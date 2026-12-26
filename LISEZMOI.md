# Bicoquette, mise en ligne

Déposez tous les fichiers de ce dossier à la racine du dépôt GitHub. Chaque page contient son CSS et son JavaScript.

## 1. GitHub Pages et bicoquette.fr

1. Dépôt > Settings > Pages > Deploy from a branch > `main` / `(root)`.
2. Custom domain : `bicoquette.fr` (le fichier `CNAME` est déjà là).
3. Chez votre bureau d'enregistrement, créez ces enregistrements DNS :
   - quatre `A` sur `@` : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - un `CNAME` sur `www` : `votre-compte.github.io`
4. Quand GitHub le propose, cochez Enforce HTTPS.

## 2. Commandes (Firebase)

1. Créez un projet Firebase réservé à Bicoquette, puis une base Firestore dans une région européenne, en mode production.
2. Firestore > Règles : collez le contenu de `firestore.rules`, puis Publier. L'atelier vous en donnera une version à votre nom (étape 5).
3. Paramètres du projet > Vos applications > Web : copiez `projectId` et `apiKey`.
4. Collez-les dans le bloc `RÉGLAGES` en bas de `index.html`, `merci.html` et `retractation.html`.

Sans ce réglage, la commande s'ouvre dans la messagerie du client, déjà rédigée.
Les commandes arrivent dans la collection `commandes`, les photos dans `commandes/…/photos`.

## 3. Paiement (Stripe)

1. Vos deux liens sont déjà dans le site. Avec vos réglages Stripe, la TVA s'ajoute au prix : le client en France paie 22,80 € pour la Silhouette (19 € hors taxe) et 58,80 € pour le Portrait (49 € hors taxe). Ce sont les prix affichés partout sur le site. Si vous changez un prix ou un réglage de taxe dans Stripe, changez-le aussi sur le site : un client doit payer exactement le prix affiché.
2. Après paiement, redirection vers `https://bicoquette.fr/merci.html`.
3. Collez les deux liens dans le bloc `RÉGLAGES` de `index.html`.

Si vous videz les deux liens, le site revient aux précommandes sans paiement.
Une commande `a-payer` n'est à fabriquer que si le paiement apparaît dans Stripe, avec le même numéro BQ-….
Dans `index.html`, les deux `InStock` annoncent à Google que la vente est ouverte. Pour revenir aux précommandes, videz les deux liens et remettez `PreOrder`.

Ne mettez jamais une clé secrète Stripe (`sk_…`) dans ces fichiers.

## 4. À compléter

- Les passages surlignés en jaune dans `mentions-legales.html` et `cgv.html`.
- L'adresse contact@bicoquette.fr, à créer.
- L'accusé de réception des rétractations, à envoyer par e-mail dès qu'une demande arrive.

## 5. L'atelier et la page du client

- `maquette.html` se publie avec le reste du site. C'est la page que reçoit le client, avec un lien secret du type `https://bicoquette.fr/maquette.html#…`. Pour voir un exemple : `maquette.html#exemple`.
- `atelier.html` est votre outil. Gardez-le sur votre ordinateur et ouvrez-le d'un double-clic : il n'a pas besoin d'être en ligne.

Mise en route, une seule fois :

1. Firebase > Authentication > Commencer > Adresse e-mail/Mot de passe > activer.
2. Onglet Utilisateurs > Ajouter un utilisateur : votre e-mail et un mot de passe solide.
3. Ouvrez `atelier.html` et entrez. Il affiche les règles de sécurité déjà remplies avec votre identifiant : copiez-les dans Firestore > Règles, puis Publier. Elles remplacent celles de l'étape 2.

Facultatif : dans Authentication > Paramètres > Actions des utilisateurs, décochez la création de comptes. Un inconnu qui créerait un compte ne verrait rien de toute façon : les règles ne connaissent que votre identifiant.

Faire une Silhouette :

1. Ouvrez la commande, vérifiez le paiement dans Stripe (le bouton y cherche l'e-mail du client), puis notez-la payée.
2. Regardez la maison sous tous les angles. Si un pan de toit est étrange, baissez « Détail du toit ». Déplacez ou enlevez les cheminées et les arbres mal placés.
3. Onglet Livrer : créez la page, envoyez l'e-mail tout prêt, notez la commande comme livrée.

Faire un Portrait, en plus :

1. Onglet Façades : cliquez sur un mur, collez la photo du client en plaçant ses quatre coins, puis tirez les fenêtres par-dessus.
2. Réglez une fenêtre, puis « Même style partout ».
3. Onglet Toit et jardin : haie, muret, allée, portail, piscine, balançoire.
4. Une retouche demandée ? Rouvrez la commande, corrigez, puis « Mettre à jour la page du client ». Le lien ne change pas.

Les photos des clients sont à effacer trois mois après la livraison : l'atelier vous le rappelle et le fait en un clic.

## 6. Référencement

Google Search Console > ajoutez `bicoquette.fr` > envoyez `sitemap.xml`.
Si vous modifiez une page, changez sa date dans `sitemap.xml`.
