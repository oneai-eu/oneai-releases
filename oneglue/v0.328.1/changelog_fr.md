# OneGlue v0.328.1 — Nouveautés

**Publié le :** 2026-12-04

**Agents : les lectures s'exécutent sans clic, les modifications demandent confirmation**

- Les commandes qui ne font que lire s'exécutent toujours sans question, par exemple `ip -br a` ou `cat /etc/hostname`.
- Les commandes qui téléversent des fichiers, envoient des données, écrivent ou exécutent quelque chose vous demandent désormais confirmation avant de démarrer, même si elles ressemblent à une requête, par exemple `curl -T` ou `sort … -o`.
- Les réponses de l'agent masquent davantage de types d'identifiants, comme les clés privées, les données de connexion dans les URL et les lignes `KEY=VALUE`. L'entrée du journal d'audit est masquée de la même façon.

**Connexion et notifications**

- Les sessions de connexion sont désormais liées à l’adresse à laquelle vous vous êtes connecté. Si vous ouvrez l’adresse d’un second Tenant dans le même navigateur, OneGlue vous demande de vous y connecter. La mise à jour ne déconnecte personne : vos sessions en cours restent valides jusqu’à leur fin, au plus tard après 24 heures.
- Les e-mails concernant les demandes d’approbation ouvrent désormais la demande dans OneGlue. Vous y décidez après vous être connecté ; le lien de l’e-mail ne décide de rien.
- Lorsqu’un administrateur de la plateforme ouvre un accès en lecture à votre Tenant en cas d’urgence, les administrateurs du Tenant reçoivent un e-mail d’information avec le motif et la période, et le journal d’audit de votre Tenant affiche une entrée.
