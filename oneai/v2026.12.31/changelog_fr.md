# OneAI v2026.12.31 — Agent de navigation avec confirmations, tarifs 2027 et Corporate Design

**Release Date:** 2027-01-01

Cette version ajoute à OneAI un agent de navigation avec confirmation de sécurité, la grille tarifaire 2027, des kits Corporate Design et un contrôle automatique des données sensibles. Nous avons également entièrement repensé le mode vocal et corrigé plusieurs failles de sécurité identifiées lors d'un test d'intrusion externe.

## Points forts

**L'agent IA navigue sur le web et demande confirmation avant les étapes irréversibles**
L'assistant peut désormais piloter une vraie session de navigateur pour vous et l'afficher en direct dans un panneau latéral. Avant toute action définitive, comme payer, commander, envoyer, signer, publier ou supprimer, il demande votre confirmation. Si vous souhaitez valider une action récurrente, vous pouvez désactiver la demande de confirmation pour un bouton précis sur un site web précis, jusqu'à la fin de la session. Grâce à Pascal, vous gardez le contrôle à tout moment.

**Grille tarifaire 2027 et nouveaux types de licences : Standard, Light, Max et Invité**
La nouvelle grille tarifaire s'applique aux clients qui souscrivent à partir de 2027. Les organisations existantes restent sur leur grille actuelle.
- Les équipes choisissent entre les licences **Standard**, **Light** et **Max**.
- Pour cinq licences payantes, vous bénéficiez d'**une licence invité gratuite**.
- Les licences Standard peuvent créer un nombre illimité de workflows, d'agents, d'apps et de jeux de données.
- Les clients Team et Gateway peuvent désormais être facturés annuellement, et le changement d'offre s'effectue directement dans l'application.
- L'option complémentaire « pack de pages » est supprimée.

Obaid a réalisé l'intégralité de l'implémentation de la tarification et des licences.

**Kits Corporate Design**
Créez des kits avec couleurs, logo, polices et votre propre modèle Word. Nous pouvons aussi les remplir automatiquement à partir de votre site web. Les documents, présentations et téléchargements Word adoptent automatiquement le design de votre organisation et restent à jour lorsque le kit est modifié. Réalisé par Pascal.

**Space PreAudit : contrôle automatique des données sensibles**
Avant qu'un fichier ne soit analysé ou transmis à l'IA, OneAI le vérifie désormais automatiquement afin de détecter des valeurs sensibles telles que des numéros de carte bancaire, des IBAN ou des identifiants. Les valeurs détectées sont masquées à l'IA, qu'elles transitent par des résultats de recherche, des résultats d'outils ou des cartes de workflow. En cas de doute, le système bloque au lieu de laisser passer. Cela renforce nettement vos exigences de gouvernance. Développé par Mirko.

**Mode vocal entièrement repensé**
- L'assistant détecte plus fiablement quand vous avez fini de parler et réagit plus rapidement.
- Pendant le traitement, il explique brièvement ce qu'il est en train de faire.
- La synthèse vocale fonctionne désormais entièrement avec nos propres voix sur des serveurs européens, et non plus via un fournisseur américain.
- La dictée en direct pendant la saisie est également nouvelle.
- Uno remarque lorsque vous ne faites qu'écouter et lit intégralement à voix haute les longues questions de projet.

## Sécurité

Un test d'intrusion externe a mis en évidence plusieurs vulnérabilités, toutes corrigées dans cette version. Les principales mesures :

- **Space PreAudit** empêche la transmission de valeurs sensibles à l'IA (voir ci-dessus).
- **Les fichiers .env** ne sont plus analysés ni lus par l'IA.
- **Les connexions WebSocket** transmettent désormais le jeton de session dans un en-tête. Les connexions d'envoi du chat et d'Uno vérifient l'authentification immédiatement.
- **Les règles de conformité et les coordonnées des partenaires** ne sont plus visibles que par les admins.
- **L'export Markdown** des documents ne signe plus que les fichiers appartenant à votre propre organisation.
- **Connexions Relay :** une seule connexion active par clé est autorisée, et une révocation prend effet immédiatement.
- **Les jetons SCIM** peuvent être renouvelés avec un délai de grâce de 24 heures ou remplacés immédiatement.
- **Les fichiers provenant de boîtes aux lettres Exchange on-premises** sont désormais traités comme du courrier externe.
- **Les opérations répétées de déplacement avec remplacement** ne suppriment plus le fichier par erreur.
- L'annulation d'une suppression d'organisation et l'onboarding sont désormais protégés contre les situations de concurrence (race conditions).
- Davantage de types d'identifiants sont masqués dans les journaux.

Un merci tout particulier à Justus et Mirko pour la correction rapide et minutieuse des résultats du test d'intrusion.

## Améliorations

**Uno et agents**
- Uno planifie des tâches en plusieurs étapes et collabore avec les projets. Réalisé par Santi.
- Les validations « Ne plus demander » sont désormais disponibles pour les jeux de données et les chats individuels.
- La gestion des serveurs MCP a été repensée.
- Les nouveaux chats démarrent désormais par défaut avec « Auto ».

**Knowledge Spaces et Connectors**
- L'explorateur de fichiers pour les Spaces a été redessiné.
- Les résultats de recherche affichent le fichier, la date, le Space et la source, avec un lien vers l'original.
- L'historique de synchronisation et les outils des Connectors sont présentés plus clairement.

**Apps et workflows**
- Vous pouvez enregistrer vos propres modèles d'apps et utiliser trois nouvelles apps de démarrage.
- Le code des apps peut être parcouru sous forme d'arborescence de fichiers, avec un retour direct vers le chat.
- Les workflows s'exécutent de manière plus fiable et réagissent plus précisément aux événements.
- Le tableau de roadmap peut être rempli automatiquement et prend en charge les descriptions en Markdown.

**Interface et onboarding**
- Un système de design unifié garantit des boîtes de dialogue, cartes, badges et états vides cohérents. L'Activity Hub et la cloche de notifications ont été redessinés, et l'interface de chat est plus épurée.
- La nouvelle page d'accueil « Premiers pas » facilite la création de projets et de Spaces. L'onboarding est désormais disponible intégralement en allemand. Oliver a réalisé l'essentiel de ce travail.

**Autres nouveautés**
- Les messages externes envoyés automatiquement comportent désormais une mention indiquant l'usage de l'IA.
- De nouveaux modèles d'image sont disponibles, et les modèles retirés sont migrés automatiquement.
- Le oneAI Notetaker pour Microsoft Teams est disponible en diffusion limitée.
- Les installations on-premise disposent d'un registre de licences et de la Licence v3.

## Corrections de bugs

- La confirmation des tâches par la voix est désormais plus fiable.
- Les invitations ne font plus accidentellement d'une personne un admin, et « Terminé » ferme immédiatement la boîte de dialogue.
- La connectivité IA est plus fiable : les messages d'erreur sont plus explicites, et Mistral fonctionne dans l'UE.
- Les enregistrements sont transcrits de façon plus complète.
- Les uploads et l'indexation sont plus fiables.
- Les révisions de documents conservent leur mise en page d'origine.
- Le plan Starter affiche désormais correctement 14 jours de journal d'audit.
- Les rejets de workers signalés à tort sont corrigés. Merci à Konstantin.

## Sous le capot

Nous avons modernisé l'infrastructure interne (routage des workers, restauration de la base de données vectorielle), ajusté la configuration de build et mis à jour les dépendances.

## Merci

Cette version a été rendue possible grâce à Pascal, Mirko, Oliver, Obaid, Justus, Santi et Konstantin.

*323 commits · 3 172 fichiers modifiés*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
