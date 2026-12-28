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

1. Vos deux liens sont déjà dans le site. Le client paie 19 € pour la Silhouette et 49 € pour le Portrait, sans rien de plus. Ce sont les prix affichés partout sur le site. Si vous changez un prix ou un réglage de taxe dans Stripe, changez-le aussi sur le site : un client doit payer exactement le prix affiché.
2. Après paiement, redirection vers `https://bicoquette.fr/merci.html`.
3. Collez les deux liens dans le bloc `RÉGLAGES` de `index.html`.

Si vous videz les deux liens, le site revient aux précommandes sans paiement.
Une commande `a-payer` n'est à fabriquer que si le paiement apparaît dans Stripe, avec le même numéro BQ-…. Une fois relié à Stripe (étape 5), l'atelier le vérifie tout seul.
Dans `index.html`, les deux `InStock` annoncent à Google que la vente est ouverte. Pour revenir aux précommandes, videz les deux liens et remettez `PreOrder`.

Ne mettez jamais une clé Stripe (`sk_…` ou `rk_…`) dans ces fichiers.

## 4. À compléter

- L'adresse contact@bicoquette.fr, à créer.
- L'accusé de réception des rétractations, à envoyer par e-mail dès qu'une demande arrive.

## 5. L'atelier et la page du client

- `maquette.html` se publie avec le reste du site. C'est la page que reçoit le client, avec un lien secret du type `https://bicoquette.fr/maquette.html#…`. Pour voir un exemple : `maquette.html#exemple`.
- `atelier.html` est votre outil. Gardez-le sur votre ordinateur et ouvrez-le d'un double-clic : il n'a pas besoin d'être en ligne.

Mise en route, une seule fois :

1. Firebase > Authentication > Commencer > Adresse e-mail/Mot de passe > activer.
2. Onglet Utilisateurs > Ajouter un utilisateur : votre e-mail et un mot de passe solide.
3. Ouvrez `atelier.html` et entrez. Il affiche les règles de sécurité déjà remplies avec votre identifiant : copiez-les dans Firestore > Règles, puis Publier. Elles remplacent celles de l'étape 2.
4. Sur la page des commandes, cliquez sur « Relier Stripe » et suivez les trois gestes. L'atelier note alors tout seul les commandes payées, à chaque ouverture et quand vous revenez sur l'onglet. La clé demandée permet seulement de lire les paiements ; elle se colle dans l'atelier et nulle part ailleurs.

Facultatif : dans Authentication > Paramètres > Actions des utilisateurs, décochez la création de comptes. Un inconnu qui créerait un compte ne verrait rien de toute façon : les règles ne connaissent que votre identifiant.

Faire une Silhouette :

1. Attendez que la commande soit « Payée, à faire ». Sans lien avec Stripe, ouvrez-la, vérifiez le paiement (le bouton cherche l'e-mail du client dans Stripe), puis notez-la payée.
2. Regardez la maison sous tous les angles. Si un pan de toit est étrange, baissez « Détail du toit ». Déplacez ou enlevez les cheminées et les arbres mal placés.
3. Onglet Livrer : créez la page, envoyez l'e-mail tout prêt, notez la commande comme livrée.

Faire un Portrait, en plus :

0. Le client envoie ses photos sur la page qui suit le paiement, ou plus tard sur `photos.html#` suivi de son numéro de commande, depuis l'appareil de son choix. L'atelier affiche « photos attendues » tant que rien n'est arrivé, et un e-mail tout prêt les demande au client.
1. Onglet Façades : cliquez sur un mur, collez la photo du client en plaçant ses quatre coins, puis tirez les fenêtres par-dessus. La photo est un calque : elle n'apparaît pas dans la maquette livrée.
2. Réglez une fenêtre, puis « Même style partout ».
3. Onglet Toit et jardin : haie, muret, allée, portail, piscine, balançoire.
4. Une retouche demandée ? Rouvrez la commande, corrigez, puis « Mettre à jour la page du client ». Le lien ne change pas.

Supprimer une commande : la corbeille au bout de sa ligne. Les photos et votre travail partent avec elle, sans retour possible. Le paiement, lui, reste dans Stripe.

Les photos des clients sont à effacer trois mois après la livraison : l'atelier vous le rappelle et le fait en un clic.

## 6. Référencement

Google Search Console > ajoutez `bicoquette.fr` > envoyez `sitemap.xml`.
Si vous modifiez une page, changez sa date dans `sitemap.xml`.
