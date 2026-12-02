# OneGlue v0.320.2 — Nouveautés

**Publié le :** 2026-12-02

**Numéro client externe pour les organisations**

- Chaque organisation peut désormais porter un numéro client externe, par exemple le numéro client de votre ERP. Il apparaît dans l'en-tête de l'organisation et sur la carte de l'organisation, et la recherche trouve l'organisation grâce à ce numéro.
- Les administrateurs du Tenant définissent et modifient le numéro là où ils modifient aussi le nom de l'organisation. Chaque modification est consignée dans le journal d'audit.

**Exporter la liste des organisations en CSV et importer les numéros client**

- Les administrateurs du Tenant exportent la liste des organisations sous forme de fichier CSV qui s'ouvre directement dans Excel : ID, nom, slug, statut, organisation parente, numéro client externe et date de création. Les organisations archivées sont incluses avec leur statut.
- Les numéros client peuvent être réimportés depuis un CSV. OneGlue affiche d'abord un aperçu chiffré (modifiés, inchangés, introuvables, non valides) et ne les applique qu'après votre confirmation. L'import associe uniquement par ID ou slug et ne modifie que le numéro client.

**oneAI et clés d'API**

- Lorsque oneAI demande vos organisations, il reçoit désormais la liste complète, même au-delà de 500 organisations, et peut retrouver une organisation par son numéro client externe.
- Les nouvelles clés d'API personnelles ont une date d'expiration par défaut. Une clé sans expiration n'est créée que si vous le choisissez expressément ; la liste indique alors « n'expire pas ».
