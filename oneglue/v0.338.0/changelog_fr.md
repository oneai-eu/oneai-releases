# OneGlue v0.338.0 — Nouveautés

**Publié le:** 2026-12-10

**Mise à jour de sécurité**

- Les commandes du GlueAgent qui interrogent un autre ordinateur Windows ne s'exécutent sans confirmation que si cet ordinateur appartient à votre tenant et que vous avez le droit de le voir. Pour les cibles inconnues, OneGlue demande une fois.
- Les clés publiques de vos passkeys sont désormais également stockées chiffrées.
- Deux constats de l'analyse automatique du code sont corrigés : les adresses web et les codes d'erreur sont vérifiés plus strictement.

Le seul changement d'utilisation est la nouvelle confirmation pour les ordinateurs cibles inconnus.
