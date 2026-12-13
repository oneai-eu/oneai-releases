# OneAI v2026.12.13 — Les agents deviennent des workflows

**Release Date:** 2026-12-13

## Points forts

**Les agents passent dans les nouveaux Workflows**

Vos agents s'exécutent désormais dans des workflows, un canvas visuel avec déclencheurs, étapes, sous-agents, validations et historique des versions. Les workflows peuvent être lancés par un planning, un fichier, un e-mail, un message de chat ou un webhook. Les étapes finales comprennent notamment l'envoi d'un e-mail, l'enregistrement dans un Knowledge Space, la création d'un fichier, la définition de variables et les conditions si/alors. Grâce à l'historique des versions, chaque modification est traçable et peut être restaurée.

Les agents existants ont été convertis automatiquement en workflows. Ils démarrent **désactivés**, afin que vous puissiez les examiner tranquillement et les activer en toute connaissance de cause. Un grand merci à Oliver, qui a piloté cette refonte.

**Une plateforme dédiée de licences et de facturation pour l'on-premise et les partenaires**

Les installations OneAI auto-hébergées fonctionnent désormais entièrement avec leur propre licence, sans passer par Stripe. La page d'abonnement, les limites de membres et les cas de support affichent la licence au lieu des tarifs SaaS. Les partenaires peuvent gérer directement dans leur portail les contrats annuels, les types de sièges et les suppressions d'organisations planifiées. Mirko a joué un rôle déterminant dans la construction de cette plateforme.

**Documents et vidéos jusqu'à 500 Mo, désormais consultables par recherche**

Les PDF, fichiers Office et vidéos jusqu'à 500 Mo sont désormais traités et rendus consultables par recherche. Cela s'applique aux envois directs comme aux fichiers provenant de sources connectées telles que OneDrive ou Google Drive. Grâce à Justus, même des documents très volumineux peuvent désormais être utilisés dans les Knowledge Spaces.

**La voix sur nos propres serveurs en Allemagne**

La reconnaissance vocale fonctionne désormais avec le modèle Whisper propre à OneAI, via la passerelle oneStack en Allemagne, pour les fichiers audio jusqu'à 49 Mo. La synthèse vocale utilise nos propres voix en allemand, anglais, français, espagnol et italien. Il n'y a plus de détour par OpenAI. Merci à Pascal pour cette migration.

## Changements majeurs (Breaking Changes)

Cette version contient plusieurs changements qui requièrent votre attention :

- **Les agents autonomes disparaissent.** Tous les agents existants de votre organisation ont été automatiquement convertis en workflows et attribués à leur créateur. Les nouveaux workflows sont initialement désactivés. **Veuillez vérifier vos workflows et les activer volontairement** avant de vous appuyer sur des automatisations planifiées ou déclenchées par des événements.
- **Le paramètre AGENTS_V2_ENABLED a été supprimé.** Il n'a plus aucun effet et peut être retiré de votre configuration.
- **Les installations on-premise ignorent les paramètres STRIPE_*.** La facturation passe exclusivement par la licence. Veuillez renseigner votre licence sur la nouvelle page « Licence & Activation ». Sans licence valide, l'installation démarre en mode de configuration au lieu de refuser de démarrer.

Au total, cette version contient 8 breaking changes. Notre équipe de support se tient volontiers à votre disposition pour toute question relative à la migration.

## Sécurité

**Les modèles de conformité détectent nettement plus de cas**

Les modèles Audit et Redact offrent désormais une protection beaucoup plus étendue :

- Ils protègent également les **appels API directs**, les descriptions d'outils et les séquences d'arrêt.
- Les valeurs réparties sur plusieurs parties de message sont détectées.
- Les correspondances qui se chevauchent sont traitées comme un tout.
- Les valeurs sont retrouvées même sous d'autres graphies, par exemple lorsqu'elles sont masquées par des caractères spéciaux ou des ligatures.
- Les modèles par défaut fournis détectent désormais de manière fiable les mots de passe, les numéros de téléphone internationaux, ainsi que les numéros de carte et les IBAN, sommes de contrôle incluses.

Ces améliorations sont l'œuvre de Mirko. Au total, la version contient 4 correctifs de sécurité.

## Améliorations

- **Connectors :** fiabilité nettement améliorée pour les intégrations OneDrive, Google Drive et SharePoint.
- **Chat :** diverses améliorations de l'interface utilisateur.
- **Facturation et quotas :** gestion plus cohérente sur l'ensemble des offres.

## Sous le capot

Le traitement des documents fonctionne désormais comme un pipeline en streaming et lit les fichiers stockés directement depuis le stockage d'objets. Tous les segments de documents traités y sont également conservés, de sorte que l'index de recherche peut être reconstruit à tout moment à partir de ceux-ci.

## Merci à l'équipe

Un grand merci à Mirko, Oliver, Pascal, Obaid, Justus et Santi pour cette version d'envergure.

---
*472 commits · 3 705 fichiers modifiés · 6 contributeurs*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
