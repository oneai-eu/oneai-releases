// Cross-row checks for model_prices.json.
// Run: node --experimental-strip-types pricing/_scripts/validate.ts [--base <file>]
//
// pricing/schema.json covers the shape of every row. This script covers what
// JSON Schema cannot express, because it spans several rows or two versions of
// the file:
//   - catalog invariants: exactly one included model, a Uno default, no alias
//     collisions, a valid successor for every retired row, reasoning fields
//     only on the backend that reads them
//   - image catalog invariants: exactly one default and one Free image model,
//     the Free one cheap enough for the Free plan, a valid successor for every
//     retired row, and a price for every size a row offers
//   - with --base (the file as it is on main): no key disappears, a catalog row
//     (chat or image) never falls back to a price-only row, and no alias is
//     dropped
//
// Keys are never removed because deployments run different app versions and
// every one of them reads this file: an older version still offers a model the
// catalog has retired, and without its price row it would bill that model at 0.
// Retire a model with `status: "retired"` instead.
//
// Run it after the schema check; it assumes the shape is already valid.
// Exits 1 and lists every problem if any rule is broken.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

type Policy = {
  seed_default?: boolean;
  free_plan?: boolean;
  included?: boolean;
  uno?: "default" | "selectable";
};

type Reasoning =
  | false
  | {
      efforts: string[];
      thinking?: "adaptive" | "budget";
      off?: "disabled" | "between_tools" | "unsupported";
      control?: "budget" | "level";
    };

type ModelRow = {
  status?: "active" | "retired";
  replaced_by?: string;
  aliases?: string[];
  route?: { backend: string; upstream_model: string; region: "eu" | "global" };
  reasoning?: Reasoning;
  policy?: Policy;
  sort?: number;
};

type ImageRow = {
  status?: "active" | "retired";
  replaced_by?: string;
  qualities?: string[];
  sizes?: string[];
  policy?: { default?: true; free_plan?: true };
  sort?: number;
  type: "quality_size" | "flat";
  pricing?: Record<string, Record<string, number>>;
  cents_per_image?: number;
  token_pricing?: unknown;
};

type PricingDocument = {
  models: Record<string, ModelRow>;
  transcription: Record<string, unknown>;
  speech?: Record<string, unknown>;
  images: Record<string, ImageRow>;
};

// The most a Free-plan image may cost, in cents, at any size the model offers.
// The Free plan generates every image with the policy.free_plan model at its
// cheapest tier and caps the count per day (dailyImageLimit in the app's
// shared/plans.ts), so this bounds what a Free user's images cost per day.
const FREE_PLAN_MAX_CENTS_PER_IMAGE = 2;

// Quality tiers from cheapest to dearest. A model without tiers bills at auto.
const QUALITY_ORDER = ["low", "medium", "high", "auto"];

const SECTIONS = ["models", "transcription", "speech", "images"] as const;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JSON_PATH = path.resolve(__dirname, "..", "model_prices.json");

function readDocument(file: string): PricingDocument {
  return JSON.parse(readFileSync(file, "utf8")) as PricingDocument;
}

function argValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  return index === -1 ? undefined : process.argv[index + 1];
}

function catalogRows(doc: PricingDocument): [string, ModelRow][] {
  return Object.entries(doc.models).filter(([, row]) => row.status !== undefined);
}

function checkCatalog(doc: PricingDocument, errors: string[]): void {
  const rows = catalogRows(doc);

  const included = rows.filter(([, row]) => row.policy?.included === true);
  if (included.length !== 1) {
    errors.push(`exactly one model must have policy.included, found ${included.length}: ${included.map(([key]) => key).join(", ") || "none"}`);
  }
  for (const [key, row] of included) {
    if (row.route?.region !== "eu") {
      errors.push(`${key}: the included model is every user's fallback and must stay in the EU (route.region "eu")`);
    }
    if (row.policy?.free_plan !== true) {
      errors.push(`${key}: the included model must also be on the Free plan (policy.free_plan)`);
    }
  }

  if (!rows.some(([, row]) => row.status === "active" && row.policy?.seed_default === true)) {
    errors.push("at least one active model must have policy.seed_default, or new organizations start with no models");
  }

  const unoDefault = rows.filter(([, row]) => row.policy?.uno === "default");
  if (unoDefault.length !== 1) {
    errors.push(`exactly one model must have policy.uno "default", found ${unoDefault.length}: ${unoDefault.map(([key]) => key).join(", ") || "none"}`);
  }

  for (const [key, row] of rows) {
    if (row.policy !== undefined && row.status !== "active") {
      errors.push(`${key}: policy is only allowed on active models, this one is ${row.status}`);
    }
    if (row.replaced_by !== undefined) {
      const successor = doc.models[row.replaced_by];
      if (row.replaced_by === key) {
        errors.push(`${key}: replaced_by points at itself`);
      } else if (successor === undefined) {
        errors.push(`${key}: replaced_by "${row.replaced_by}" is not a model in this file`);
      } else if (successor.status !== "active") {
        errors.push(`${key}: replaced_by "${row.replaced_by}" must be an active model, it is ${successor.status ?? "price-only"}`);
      }
    }
  }

  // Each reasoning field tells one backend how to shape its request; on any
  // other backend nothing reads it, so it can only be a mistake.
  const backendOnly = [
    ["thinking", "anthropic"],
    ["off", "anthropic"],
    ["control", "google"],
  ] as const;
  for (const [key, row] of rows) {
    const reasoning = row.reasoning;
    if (reasoning === undefined || reasoning === false) {
      continue;
    }
    for (const [field, backend] of backendOnly) {
      if (reasoning[field] !== undefined && row.route?.backend !== backend) {
        errors.push(`${key}: reasoning.${field} is only read for ${backend} models, this one is routed to ${row.route?.backend}`);
      }
    }
  }

  const aliasOwner = new Map<string, string>();
  for (const [key, row] of rows) {
    for (const alias of row.aliases ?? []) {
      if (alias in doc.models) {
        errors.push(`${key}: alias "${alias}" is also a model key`);
      }
      const owner = aliasOwner.get(alias);
      if (owner !== undefined) {
        errors.push(`${key}: alias "${alias}" is already an alias of ${owner}`);
      }
      aliasOwner.set(alias, key);
    }
  }

  const sortOwner = new Map<number, string>();
  for (const [key, row] of rows) {
    if (row.sort === undefined) {
      continue;
    }
    const owner = sortOwner.get(row.sort);
    if (owner !== undefined) {
      errors.push(`${key}: sort ${row.sort} is already used by ${owner}`);
    }
    sortOwner.set(row.sort, key);
  }
}

function imageCatalogRows(doc: PricingDocument): [string, ImageRow][] {
  return Object.entries(doc.images).filter(([, row]) => row.status !== undefined);
}

// What one image costs at each size the row offers, at the tier the Free plan
// would generate it at: the cheapest tier it has, or auto without tiers.
function cheapestTierPrices(row: ImageRow): number[] {
  if (row.type === "flat") {
    return [row.cents_per_image ?? 0];
  }
  const tier = QUALITY_ORDER.find((quality) => row.qualities?.includes(quality)) ?? "auto";
  const table = row.pricing?.[tier] ?? {};
  return (row.sizes ?? Object.keys(table)).filter((size) => size !== "auto").map((size) => table[size] ?? 0);
}

function checkImageCatalog(doc: PricingDocument, errors: string[]): void {
  const rows = imageCatalogRows(doc);

  for (const flag of ["default", "free_plan"] as const) {
    const flagged = rows.filter(([, row]) => row.policy?.[flag] === true);
    if (flagged.length !== 1) {
      errors.push(`images: exactly one image model must have policy.${flag}, found ${flagged.length}: ${flagged.map(([key]) => key).join(", ") || "none"}`);
    }
  }

  for (const [key, row] of rows) {
    if (row.policy !== undefined && row.status !== "active") {
      errors.push(`images.${key}: policy is only allowed on active image models, this one is ${row.status}`);
    }
    if (row.policy?.free_plan === true && row.token_pricing !== undefined) {
      // The app bills such a row from the tokens the provider reports; its table
      // is only the fallback, and for GPT Image 2.x it is far below what is
      // billed (0.6 cents at low against about 2.5 measured).
      errors.push(`images.${key}: the Free plan's image model must have a fixed per-image price, but this one is billed per token (token_pricing)`);
    } else if (row.policy?.free_plan === true) {
      const dearest = Math.max(...cheapestTierPrices(row));
      if (dearest > FREE_PLAN_MAX_CENTS_PER_IMAGE) {
        errors.push(`images.${key}: the Free plan's image model costs up to ${dearest} cents per image at its cheapest tier, above the ${FREE_PLAN_MAX_CENTS_PER_IMAGE}-cent limit`);
      }
    }
    if (row.replaced_by !== undefined) {
      const successor = doc.images[row.replaced_by];
      if (row.replaced_by === key) {
        errors.push(`images.${key}: replaced_by points at itself`);
      } else if (successor === undefined) {
        errors.push(`images.${key}: replaced_by "${row.replaced_by}" is not an image model in this file`);
      } else if (successor.status !== "active") {
        errors.push(`images.${key}: replaced_by "${row.replaced_by}" must be an active image model, it is ${successor.status ?? "price-only"}`);
      }
    }
    // A size the row offers but the table cannot price would bill at whatever
    // the app falls back to, so every offered size needs a price in every tier.
    if (row.type === "quality_size") {
      for (const [tier, table] of Object.entries(row.pricing ?? {})) {
        for (const size of row.sizes ?? []) {
          if (size !== "auto" && table[size] === undefined) {
            errors.push(`images.${key}: offers ${size}, but pricing.${tier} has no price for it`);
          }
        }
      }
    }
  }

  const sortOwner = new Map<number, string>();
  for (const [key, row] of rows) {
    if (row.sort === undefined) {
      continue;
    }
    const owner = sortOwner.get(row.sort);
    if (owner !== undefined) {
      errors.push(`images.${key}: sort ${row.sort} is already used by ${owner}`);
    }
    sortOwner.set(row.sort, key);
  }
}

function checkAgainstBase(doc: PricingDocument, base: PricingDocument, errors: string[]): void {
  for (const section of SECTIONS) {
    for (const key of Object.keys(base[section] ?? {})) {
      if (!(key in (doc[section] ?? {}))) {
        errors.push(`${section}.${key}: removed, but rows are never deleted - older app versions still bill it from this file (retire a model with status "retired")`);
      }
    }
  }

  for (const [key, baseRow] of catalogRows(base)) {
    const row = doc.models[key];
    if (row === undefined) {
      continue;
    }
    if (row.status === undefined) {
      errors.push(`${key}: lost its catalog fields - retire it with status "retired" instead`);
      continue;
    }
    for (const alias of baseRow.aliases ?? []) {
      if (!(row.aliases ?? []).includes(alias)) {
        errors.push(`${key}: alias "${alias}" was dropped, but stored references and API clients may still use it`);
      }
    }
  }

  for (const [key] of imageCatalogRows(base)) {
    const row = doc.images[key];
    if (row !== undefined && row.status === undefined) {
      errors.push(`images.${key}: lost its catalog fields - retire it with status "retired" instead`);
    }
  }
}

const basePath = argValue("--base");
const doc = readDocument(JSON_PATH);
const errors: string[] = [];

checkCatalog(doc, errors);
checkImageCatalog(doc, errors);
if (basePath !== undefined) {
  checkAgainstBase(doc, readDocument(basePath), errors);
}

if (errors.length > 0) {
  console.error(`model_prices.json: ${errors.length} problem(s)`);
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

const catalogCount = catalogRows(doc).length;
const imageCatalogCount = imageCatalogRows(doc).length;
console.log(`model_prices.json: ok (${Object.keys(doc.models).length} models, ${catalogCount} in the catalog; ${Object.keys(doc.images).length} image models, ${imageCatalogCount} in the catalog${basePath === undefined ? "" : `, compared with ${basePath}`})`);
