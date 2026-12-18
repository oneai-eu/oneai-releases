# Pricing

Source of truth for LLM, image, and transcription model prices used by oneAI products for billing.

Like changelogs, prices change more often than code and need to be consumed by every deployment type — SaaS, Private Cloud, and On-Prem — without requiring an app release. Apps fetch this JSON from `raw.githubusercontent.com` at runtime, cache it, and fall back to a bundled snapshot if the fetch fails.

## Quick Start

### Base URL

```
https://raw.githubusercontent.com/oneai-eu/oneai-releases/main/pricing
```

### Common Operations

| Operation | URL |
|---|---|
| Fetch all prices | `{base}/model_prices.json` |

### Example: Fetch Prices

```
GET https://raw.githubusercontent.com/oneai-eu/oneai-releases/main/pricing/model_prices.json
```

## Files

| File | Purpose |
|---|---|
| `model_prices.json` | All token, image, and transcription pricing, plus the model catalog - **consumed by apps** |
| `schema.json` | JSON Schema for `model_prices.json` (see "Validation") |
| `_scripts/validate.ts` | Cross-row rules the schema cannot express (see "Validation") |
| `_scripts/sync.ts` | Daily sync orchestrator (see [`_scripts/README.md`](_scripts/README.md)) |
| `_scripts/scrapers/` | Per-provider scraper modules |
| `README.md` | This file |

## How Prices Get Updated

**All prices are maintained manually.** The provider's own pricing page is the source of truth, and the JSON in this directory is what apps use for billing.

The `Sync pricing` GitHub Action that previously ran daily at 03:00 UTC was removed on 2026-09-07. Its per-provider scrapers broke whenever a vendor restyled a pricing page, so the job failed for long stretches with no visible signal, and it only ever covered OpenAI and Mistral — a minority of the catalogue. Recover it from git history if it is ever needed: see `.github/workflows/sync-pricing.yml` at commit `3eb5d56` or earlier.

CI (see "Validation") checks the file's shape and that no row disappears, but not whether a price is right, so the review step below is still the only thing standing between a wrong price and production billing.

### Models the scraper skips

Entries carrying `manual_only: true` and a `manual_only_reason` predate the removal of the sync; the flag marked models the scraper was not allowed to overwrite. It now has no effect on any tooling in this repository — every entry is manual. The `manual_only_reason` strings are retained as historical justification for how each price was set.

### Updating a Price Manually

If a provider changes a price and the daily sync hasn't run yet:

1. Open a PR editing `model_prices.json`
2. Link the provider's pricing page in the PR description
3. Wait for the `Validate pricing` check to pass
4. Get one review, merge

## File Formats

### `model_prices.json`

```jsonc
{
  "version": "YYYY-MM-DD",
  "benchmark_source": {                 // where every row's `benchmark` comes from - see "Benchmarks"
    "name": string, "version": string, "url": string, "retrieved": "YYYY-MM-DD", "notes": string
  },
  "models": {
    "<model-id>": {
      "display_name": string,          // UI label, e.g. "Opus 5"
      "provider": "openai" | "anthropic" | "google" | "mistral" | "xai" | "oneai" | "deepseek" | "qwen"
                | "moonshotai" | "zai" | "minimax",
                                        // the model's AUTHOR — who made the weights
      "hoster": "openai" | "google-vertex" | "mistral" | "weber" | "greenpt" | "oneai",
                                        // who serves the API we call
      "location": "global" | "europe" | "germany" | "baden-wuerttemberg",
                                        // optional — most specific hosting region of the
                                        // DEFAULT SaaS routing. Each level implies the
                                        // broader ones: baden-wuerttemberg is also
                                        // germany- and europe-hosted. Omitted where the
                                        // location is deployment-specific (internal
                                        // oneai models). Compliance-authoritative
                                        // residency stays in the app's routing code,
                                        // which a deployment can repoint.
      "data_retention_days": integer,   // optional — days the upstream provider keeps
                                        // prompts and responses after a request
                                        // (Anthropic's Covered Models, e.g. Fable 5.2,
                                        // require 30 and are not offered under zero
                                        // data retention). Omitted: nothing is kept
                                        // beyond the request. The app shows it in the
                                        // model picker.
      // catalog fields (status, route, policy, ...) - see "Model catalog"
      "input_cents_per_mtok": number,
      "cached_cents_per_mtok": number,
      "output_cents_per_mtok": number,
      "notes": string,                 // optional
      "manual_only": true,             // optional — skip in daily sync
      "manual_only_reason": string,    // required when manual_only is true
      "gemini_tier_preference": "at_or_under_200k" | "above_200k", // Gemini Pro models only
      "benchmark": {                    // optional - display only, see "Benchmarks"
        "intelligence_index": number,   // Artificial Analysis Intelligence Index score
        "tokens_per_task": {            // average tokens of one index task
          "input": number,              // uncached input
          "cache_read": number,
          "cache_write": number,
          "output": number              // reasoning + answer
        },
        "effort": string,               // optional - reasoning effort of the measured variant
        "variant": string               // Artificial Analysis model slug that was measured
      }
    }
  },
  "transcription": {
    "<model-id>": {
      "provider": "...",
      "cents_per_minute": number
    }
  },
  "images": {
    "<model-id>": {
      "provider": "...",
      // catalog fields (status, route, sizes, policy, ...): see "Image models"
      "type": "quality_size" | "flat",
      "cents_per_image": number,       // when type=flat
      "pricing": {                      // when type=quality_size
        "<quality>": { "<size>": number }
      },
      "token_pricing": {                // optional — see "Token-priced images"
        "text_input_cents_per_mtok": number,
        "image_input_cents_per_mtok": number,
        "output_cents_per_mtok": number,
        "text_output_cents_per_mtok": number   // optional — gpt-image-1.5 only
      }
    }
  }
}
```

### Token-priced images

OpenAI stopped publishing a per-image table with GPT Image 2: those models bill purely per token, and the GPT Image 2.5 page states that the GPT Image 2 calculator does not even estimate its token consumption. Any per-image figure for them is therefore an assumption.

`token_pricing` is the exact alternative. When an image entry carries it, the app prices the request from the token counts the provider returned (`usage.output_tokens` plus the `input_tokens_details` text/image split) instead of from the table. Text and image input are separate rates because OpenAI charges $5.00 and $8.00 per MTok respectively, and an edit request is mostly image tokens.

Three rules for maintaining it:

- **It is additive, never a replacement.** Keep the `pricing` table on the same entry. The app falls back to it when a response reports no usable usage, and an older deployment that does not know the field keeps billing the table — which is what lets this file and the app ship in either order.
- **No cached rate.** OpenAI publishes one, but the Images API response has no cached-token breakdown, so it cannot be observed and must not be guessed.
- **Only for models whose response reports token usage.** Every OpenAI image model does, so all of them carry `token_pricing` — including `gpt-image-1`, `-1-mini` and `-1.5`, whose published per-image tables stay as the fallback. Gemini and FLUX report no token usage at all.

`text_output_cents_per_mtok` is optional. Only `gpt-image-1.5` reports text output (hidden reasoning, in `usage.output_tokens_details.text_tokens`), and OpenAI bills it at $10.00/MTok against $32.00/MTok for image output. When the field is absent, every output token bills at `output_cents_per_mtok`.

### Units

- **All prices in cents per unit.** Numerals mirror the providers' USD list prices
  (that is what the scrapers read); oneAI bills them 1:1 as EUR cents, so the EUR/USD
  spread is a deliberate cushion, not an error. EUR-native providers (weber.cloud, GreenPT)
  are entered in actual EUR.
- **Token prices** are per 1,000,000 tokens (MTok).
- **Transcription** is per minute.
- **Images** are per image.

### Provider-Specific Notes

- **Anthropic**: `input_cents_per_mtok` reflects the cache-write price (1.25× base). Cache reads use `cached_cents_per_mtok`.
- **Mistral**: Mistral bills a cache hit (`usage.prompt_tokens_details.cached_tokens`) at 10 % of the input price where its price list shows a cached rate. A row records that rate (`mistral-large-4`: 7); `0` means no cached rate is published, and oneAI then bills a hit at the input rate, never as free. The scraper emits `0` for the models it reads, since mistral.ai/pricing/api shows none.
- **Embeddings**: only `input_cents_per_mtok` is used; output and cached are `0`.
- **Provider vs hoster**: `provider` names the model's author (what a customer picks on),
  `hoster` names which API serves it. Claude and Gemini rows are `hoster: google-vertex`;
  the open-weight DeepSeek/Qwen rows are authored by `deepseek`/`qwen` and served by
  `weber` (weber.cloud, Balingen — `location: baden-wuerttemberg`). The Kimi, GLM and
  MiniMax rows are authored by `moonshotai`/`zai`/`minimax` and served by `greenpt`
  (GreenPT BV, Utrecht; EU inference in France and Finland - `location: europe`).
- **Vertex EU premium**: Gemini and Claude EU-region rows price at exactly 1.10× their
  `-global` twin, because Google and Anthropic publish separate global and non-global
  rates for them. **xAI does not follow this**: only global-region rates are published
  for Grok, so an EU-served Grok request prices the same as the global twin.
- **List price only** — promotional/introductory discounts are not reflected.
  `gemini-3.7-flash` is on an introductory rate at half its list price until
  2026-12-31, which is why its row is lower than the list suggests. When adding a
  Vertex model, note in `manual_only_reason` that the row is list price and may need
  halving if the model carries the same promotion.

## Model catalog

A row that carries `status` is a **catalog row**: besides its prices it describes everything oneAI needs to offer the model - how the gateway reaches it, what it can do, where it appears in the pickers and which plan rules apply. A row without `status` is **price-only**: it is billed when used (the internal `oneai-*` models, or a model priced ahead of its launch) but never offered.

oneAI reads the chat catalog rows on every catalog refresh, so a model is added, retired or re-defaulted here without an app release. Image catalog rows work the same way from the first app release after v2026.12.13 (oneai#4732). Older releases, including on-prem installs, still take their image list from their own code and read only an image row's prices, so a new image model reaches them only after an upgrade.

### Fields

```jsonc
"<model-key>": {                  // the billing key, and the model id the app uses today
  "status": "active" | "retired",
  "replaced_by": string,          // retired rows only: the active successor
  "aliases": [string],            // optional: older ids the model is still known by
                                  // (stored grants, API clients)
  "route": {
    "backend": "anthropic" | "google" | "grok" | "greenpt" | "mistral" | "oneai" | "openai" | "weber",
    "upstream_model": string,     // the model id sent to the provider,
                                  // e.g. "xai/grok-4.3", "claude-haiku-4-5@20251001"
    "region": "eu" | "global"     // see "Route"
  },
  "context_window": number,       // input context in tokens
  "max_output_tokens": number,    // optional: provider-documented maximum output. Absent
                                  // means unknown, and the app then sends no limit at all
  "capabilities": ["advanced" | "stream" | "vision" | "multimodal"],
  "reasoning": false | {
    "efforts": ["low" | "medium" | "high" | "xhigh" | "max"],
                                              // the efforts the model accepts, from the
                                              // provider's model page; xhigh/max only
                                              // where documented
    "thinking": "adaptive" | "budget",        // Anthropic only: adaptive thinking or
                                              // the legacy budget_tokens shape
    "off": "disabled" | "between_tools" | "unsupported",
                                              // Anthropic only, optional: how the model
                                              // runs with the least thinking (see
                                              // "Reasoning")
    "control": "budget" | "level"             // Google only, optional: thinking sized
                                              // by a token budget or by a level
  },
  "mid_conversation_system": true,  // Anthropic only, optional: see "System messages"
  "mid_conversation_tool_changes": true,  // Anthropic only, optional: see "System messages"
  "description": { "en": string, "de": string },  // de optional
  "purpose": {                    // optional: input for the Auto routing classifier
    "text": string,
    "tier": 1 | 2 | 3,            // fast and cheap | balanced | frontier
    "great_for": ["marketing" | "development" | "research" | "content_creation" | "data_analysis" | "customer_support"]
  },
  "tags": ["recommended" | "quality"],  // optional
  "policy": {                     // optional, active rows only
    "seed_default": true,         // enabled for every newly created organization
    "free_plan": true,            // usable on the Free plan
    "included": true,             // never billed, and the fallback every quota and
                                  // payment gate falls back to
    "uno": "default" | "selectable"  // Uno may run on it; default = Uno's model on paid
                                     // plans when the organization chose none
  },
  "sort": number                  // position in the pickers, ascending
}
```

### Lifecycle

- `active` - offered everywhere.
- `retired` - never offered. Anything that still points at the model (an organization's default, an agent, Uno) resolves to `replaced_by`. The row keeps its prices: deployments run different app versions, and an older one that still offers the model would bill it at 0 without its price row.

**Rows are never deleted, and aliases are never dropped.** CI checks both against main.

### Reasoning

`efforts` lists what the model accepts; the app never sends an effort outside it. Some models also need their request shaped differently, and two optional fields say how, so such a model needs no app change:

| Field | Backend | Values |
|---|---|---|
| `thinking` | `anthropic` | `adaptive`: thinking sized by `effort`. `budget`: the older `budget_tokens` shape. |
| `off` | `anthropic` | How the model runs with the least thinking. `disabled` (the default when absent): thinking `{ "type": "disabled" }`. `between_tools`: the model rejects `disabled` and takes `{ "type": "between_tools" }` instead. `unsupported`: thinking cannot be switched off at all, so the field is left out and the lowest effort is sent. |
| `control` | `google` | `budget` (the default when absent): a `thinking_budget` in tokens. `level`: a `thinking_level`, for models that reject a budget. |

Each field is checked against `route.backend`, because no other backend reads it.

### System messages

A client may send a system message in the middle of a conversation (Claude Code sends one after every tool round). `mid_conversation_system: true` says the model takes it natively, as a `role: "system"` message inside `messages`, so the app sends it there. Without the field the app sends it as a user message wrapped in `<system-reminder>`, because the model answers a native one with a 400. The system messages a conversation starts with always form the system prompt.

Only `anthropic` rows carry it; every other backend decides for itself (OpenAI, Mistral and the Chat Completions backends take a system message anywhere, Gemini nowhere). Set it from Anthropic's model list for mid-conversation system messages: on 2026-12-02 Claude Opus 5, Opus 5.5, Opus 4.8, Fable 5 / 5.1 / 5.2, Sonnet 5.5 and Haiku 5.5 take it, Claude Sonnet 5 and Haiku 4.5 do not.

`mid_conversation_tool_changes: true` says the model also takes `tool_addition` / `tool_removal` blocks by reference (beta `mid-conversation-tool-changes-2026-07-01`, the form Vertex offers). The app then forwards a tool change natively, with a tool first defined mid-conversation appended to `tools` with `defer_loading`, so a tool change no longer costs the prompt cache. Without the field the app folds tool changes into `tools`. It requires `mid_conversation_system`, since the blocks travel in a system message. Anthropic offers tool changes on the same models as mid-conversation system messages.

### Route

`route` picks one of the gateway adapters built into the app. It never carries a host, URL or credential, so no change to this file can send traffic or API keys anywhere the app does not already know. `region` is where the request is served:

| `backend` | `eu` | `global` |
|---|---|---|
| `anthropic` | Vertex, `VERTEX_CLAUDE_LOCATION` (default: the `eu` multi-region) | Vertex `global` |
| `google` | Vertex `eu` multi-region | Vertex `global` |
| `grok` | Vertex `eu` multi-region | Vertex `global` |
| `greenpt` | GreenPT's EU API (France, Finland) | not available |
| `mistral` | Mistral's EU API | not available |
| `oneai` | oneAI's own GPUs, Germany | not available |
| `weber` | weber.cloud, Germany | not available |
| `openai` | not available | OpenAI |

A model's EU residency claim is derived from `region`, so the claim and the routing cannot disagree. `location` stays a display hint: it may narrow `eu` to Germany, never widen `global`. Adding a backend or a region is an app change by design.

An EU model and its `-global` twin are two catalog rows with the same `upstream_model` and different regions.

### Plan rules

Checked by `_scripts/validate.ts`:

- exactly one `included` row, which is active, routed to `eu` and on the Free plan
- at least one active `seed_default` row, or new organizations start with no models
- exactly one `uno: "default"` row (on the Free plan Uno always runs on the included model)
- `policy` only on active rows, and `replaced_by` always points at an active row
- aliases and `sort` values are unique, and no alias is also a model key

### Image models

An image row that carries `status` is an **image catalog row**, on the same lifecycle as a chat row: `active` or `retired` with `replaced_by`, never deleted. Its prices stay where they were (`type`, `pricing` / `cents_per_image`, `token_pricing`), so every app version keeps billing it.

```jsonc
"<image-model-key>": {            // the billing key and the model id the app uses
  "provider": "openai" | "google" | "bfl",   // must match route.api, see below
  "display_name": string,
  "status": "active" | "retired",
  "replaced_by": string,          // retired rows only: the active successor
  "description": { "en": string, "de": string },  // optional, de optional
  "route": {
    "api": "openai" | "gemini" | "flux2" | "flux3",
    "upstream_model": string,     // the id sent to the provider (for BFL the endpoint path)
    "region": "eu" | "global"     // fixed per api, see below
  },
  "sizes": ["1024x1024" | "1024x1536" | "1536x1024" | "auto"],  // openai, flux2, flux3
  "qualities": ["low" | "medium" | "high" | "auto"],            // openai only
  "aspect_ratios": ["1:1" | "2:3" | "3:2" | "3:4" | "4:3" | "9:16" | "16:9" | "21:9"],  // gemini only
  "max_n": number,                // images per request, 1-10
  "editing": boolean,             // also edits an image it is given
  "background": boolean,          // optional, openai only: takes transparent / opaque
  "policy": {                     // optional, active rows only
    "default": true,              // the default image model: seeded for every new
                                  // organization and used when nothing else is chosen
    "free_plan": true             // the Free plan's image model: every Free request is
                                  // generated with it, at its cheapest quality tier
  },
  "sort": number                  // position in the pickers, ascending
}
```

`route.api` picks one of the request formats built into the app. Like a chat route it carries no host, URL or credential, and a new format (a fourth provider, a provider changing its wire) is an app change by design:

| `api` | `provider` | `region` | sizing | output format |
|---|---|---|---|---|
| `openai` | `openai` | `global` | `sizes` (with `auto`) and `qualities`; `max_n` up to 10, `background` | webp |
| `gemini` | `google` | `global` (Vertex global) | `aspect_ratios`; one image per request | png |
| `flux2` | `bfl` | `eu` (`api.eu.bfl.ai`) | `sizes` without `auto`; one image per request | webp |
| `flux3` | `bfl` | `eu` (`api.eu.bfl.ai`) | `sizes` without `auto`; one image per request | jpeg (FLUX 3 refuses webp) |

The output format follows the API and is always the provider's own encoding, never re-encoded, so the provider's C2PA label reaches the user.

The app reads image rows one by one. A row it cannot read (an unknown `api`, a `region` other than its API's, no size or tier it knows) is left out and logged, and the other rows still load. A document without exactly one active `default` and one active `free_plan` row leaves the app on the image catalog it last loaded; it keeps applying the document's prices.

Checked by `_scripts/validate.ts`:

- exactly one active `default` row and exactly one active `free_plan` row
- the `free_plan` row has a fixed per-image price (no `token_pricing`) of at most 2 cents at every size it offers, at its cheapest tier. The Free plan also caps images per day, so this bounds what a Free user's images cost
- every size a `quality_size` row offers is priced in every tier
- `policy` only on active rows, `replaced_by` always points at an active image row, and `sort` values are unique among image rows

## Validation

Every PR, and every push to main that touches `pricing/`, runs `.github/workflows/validate-pricing.yml`:

1. **Schema** - `schema.json` checks the shape of every row, including the price fields every app version requires. An unknown field fails, which catches typos.
2. **Cross-row rules** - `_scripts/validate.ts` checks the plan and image rules above and compares with main: no key removed from `models`, `transcription`, `speech` or `images`, no catalog row (chat or image) turned back into a price-only row, no alias dropped.

Run both locally before pushing:

```bash
npx --yes ajv-cli@5.0.0 validate --spec=draft2020 -s pricing/schema.json -d pricing/model_prices.json
git show origin/main:pricing/model_prices.json > /tmp/base.json
node --experimental-strip-types pricing/_scripts/validate.ts --base /tmp/base.json
```

CI checks the shape, not whether a price is right. The review against the provider's pricing page is still what protects billing.

## Benchmarks (cost to capability)

The chat model picker shows a **cost-to-capability** meter next to the price: how a model's capability compares with what it costs, relative to every other row in this file. The `benchmark` block on a model row is the data behind it. It is **display only** - billing never reads it, and the app validates it separately so a malformed block cannot affect prices.

### Source

[Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models) (`benchmark_source` records the version and the retrieval date). It is an independent composite of agentic, coding, knowledge and reasoning evaluations, and it publishes, per model, both the score and what one evaluation task cost.

- `intelligence_index` - the score of the measured variant.
- `tokens_per_task` - the average tokens of one index task. Derived from Artificial Analysis' per-task **cost** breakdown divided by the reference prices it used (`nonCacheInput / input price`, `cacheRead / cache-hit price`, `cacheWrite / cache-write price` - the input price where none is published - and `output / output price`). The derived `output` equals Artificial Analysis' own published output tokens per task for every row, which is the check that the derivation is right.

Token counts rather than a cost are stored because they do not depend on price: the app re-prices them at **this row's own rates**, so the EU uplift, weber.cloud's EUR prices and every future price change flow into the meter without touching the benchmark. A cached rate of `0` means the provider does not cache (Mistral), so those tokens price at the input rate.

### Which variant a row gets

Reasoning models are measured at several efforts, and the score moves a lot with it (Opus 5.5 on Index v5: 35 at low, 58 at max). A row carries the variant matching what oneAI actually sends by default - reasoning effort **medium**, or the non-reasoning variant for a model the app runs without reasoning. Where that exact variant was not measured, a variant **one effort step** away (`low` or `high`) or the model's **single published variant** is used, and `effort` says so. A variant two or more steps away (only `xhigh` or `max` measured) would overstate a medium-effort row by 10 to 20 points, so such a row is left **without** a benchmark rather than guessed:

| Row | Variant used | Why |
|---|---|---|
| `grok-4.7` (+ `-global`) | `high` | medium not measured; low and high are equally close, high is xAI's default |
| `qwen4-35b-a3b` | `high` | weber.cloud rejects medium; high is its default |
| `glm-5.3` | `low` | medium not measured; the other variant is max |
| `zai-glm-5-4` | `high` | the model rejects medium; high is one step away |
| `gemini-3.5-flash-lite` (+ `-global`), `mistral-medium-latest` | single measured variant (`high`) | only variant published |
| `kimi-k3.1-pro`, `glm-5.3-flash` | single measured variant (`max`) | only variant published |
| `minimax-m3` | single measured variant | only variant published |
| `deepseek-v4.1-flash`, `oneai-standard` | DeepSeek V4.1 Flash (Max), now the 1214 snapshot | weber.cloud runs it at its default thinking effort, which tracks high; only Max is measured |
| `claude-haiku-4-5` | Claude 4.5 Haiku (Reasoning) | runs with thinking enabled |
| *none*: `gpt-6-sol`, `gpt-5.6-terra`, `gpt-5.6-luna`, `claude-opus-5`, `grok-4.6` (+ `-global`) | - | on Index v5 Artificial Analysis keeps only the `max` or `xhigh` variant of models it marks deprecated |
| *none*: `gpt-5.6-sol`, `claude-sonnet-5`, `grok-4.3`, `gemini-3.6-flash`, `gemini-3.7-flash` (+ `-global`), `mistral-large-latest`, `deepseek-v4-flash*` | - | no Index v5 score at any effort |
| *none*: `deepseek-v4.1-flash-1214` | - | GreenPT receives oneAI's effort, and only the max variant is measured |
| *none*: `mistral-5-flash`, `mistral-5-nano` | - | Mistral receives oneAI's effort (medium clamps up to high); Artificial Analysis measures only Mistral 5 Flash at max, and Nano not yet |
| *none*: `mistral-small-latest` | - | the non-reasoning variant the app uses has no score |
| *none*: `gpt-5.5-pro`, `kimi-k3`, `mistral-euaiact-finetuned`, `oneai-*` | - | not scored, token split not published, or not a public model |

Index v5 (2026-10-27) replaced most of v4's evaluations, so its scores are on a different scale: never mix versions in this file, re-score every row when `benchmark_source.version` changes. For six models (`gpt-6.1-sol`, `gpt-6-astra`, `gpt-6-luna`, `claude-fable-5-2`, `claude-haiku-5-5` and `grok-4.7`, with their twins) Artificial Analysis' cost split does not add up at the prices it lists. Their `tokens_per_task` is reconstructed: `output` is Artificial Analysis' published figure, the prices are scaled by the ratio that figure implies, `cache_write` is priced at 1.25x the scaled input rate, and `cache_read` is the remainder of the published input total. `output`, the only figure the cost profile reads, is exact for every row.

### How the app turns it into a tier

1. Cost of one **typical oneAI request** at this row's rates, from `cost_profile` (below): `input_tokens × (1 − s) × input + input_tokens × s × cached + output_tokens × (benchmark output per task / reference_output_tokens_per_task) × output`, where `s` is the profile's `cache_hit_share` for the row's `hoster` (else its `default`). A cached rate of `0` prices cached tokens at the input rate. Without a usable `cost_profile` the app falls back to the cost of one benchmark task: `input × input + cache_read × cached + cache_write × cache_write + output × output`.
2. **Overpay factor**: this row's cost divided by the cost of the **cheapest offered row that scores at least as high and is hosted at least as strictly**. Hosting ranks Germany above EU above global (the route region, narrowed to Germany by `location`), so a German-hosted model is weighed against German-hosted models only, an EU model against EU and German ones, and a global model against all of them. A retired row is no alternative anyone can pick and takes no part. `1` means no model a customer with the same hosting requirement could pick delivers the same capability for less.
3. Tier: up to 1.25× *excellent*, up to 2× *good*, up to 4× *fair*, above *low*.

A plain score-per-cent ratio was rejected because it rewards weak cheap models: a model scoring 9 at 10 cents would rank above one scoring 40 at 25.

The benchmark task is not the cost basis because it is agentic: one task reads 1 to 22 million cached tokens, so with the task mix a row's cache rate decided its whole cost. weber.cloud prices cached input at half its input rate where Anthropic and OpenAI charge a tenth, which put DeepSeek and Qwen at the bottom of the meter on a workload our chat does not have.

### Cost profile

`cost_profile` is one typical request on our platform: `input_tokens` and `output_tokens` per request, `cache_hit_share` per hoster, and `reference_output_tokens_per_task`, the median benchmark output per task over the active rows, which scales each row's output by how verbose the model is. It is display only, like the benchmarks. `basis` says whether the figures are an `estimate` or `measured`; measure them from the gateway's own usage table over the last 30 days:

```sql
SELECT model_id,
       sum(requests) AS requests,
       round(sum(input_tokens)::numeric / sum(requests)) AS input_per_request,
       round(sum(output_tokens)::numeric / sum(requests)) AS output_per_request,
       round(sum(cached_tokens)::numeric / nullif(sum(input_tokens), 0), 2) AS cache_hit_share
FROM llm_usage
WHERE kind = 'responses' AND usage_date >= current_date - 30
GROUP BY model_id
ORDER BY requests DESC;
```

Take the request-weighted input and output per request across all models, and the cache hit share per hoster, then set `basis` to `measured` and `retrieved` to the day of the query. Recompute `reference_output_tokens_per_task` whenever a benchmarked row is added or retired.

### Refreshing

Re-read the variants from Artificial Analysis when a model is added, when its row's default effort changes, or when the index version changes, and update `benchmark_source.retrieved`. Keep the attribution: the scores are Artificial Analysis' work, and any surface showing them must credit it.

## Internal Models

Some platform-internal models (vision OCR, embeddings used for RAG, summarization) were historically not billed to customers — configured in apps via environment variables and treated as zero-cost by the billing layer.

As of the **Gateway plan launch**, oneAI's own models are billed and live in this file under `provider: "oneai"` (`oneai-embed`, `oneai-vision`, `oneai-summary`). They are flagged `manual_only: true` because there is no public pricing page to scrape — update their prices by editing this file directly. Any remaining internal usage outside the Gateway plan may still be zero-rated by the consuming app's configuration.

## Integration Example

```typescript
const BASE_URL = "https://raw.githubusercontent.com/oneai-eu/oneai-releases/main";

async function fetchModelPrices(): Promise<ModelPrices> {
  const res = await fetch(`${BASE_URL}/pricing/model_prices.json`);
  if (!res.ok) throw new Error("Failed to fetch model prices");
  return res.json();
}
```

Apps are expected to:
- Cache the response in memory (refresh every 5–15 min)
- Ship a bundled fallback snapshot in case fetch fails at startup
- Fail loudly (alert) on unknown model IDs, not silently default

## For Contributors

Unlike changelogs (which are auto-generated by n8n + AI agents), pricing PRs require human review against the provider's official pricing page before merge.