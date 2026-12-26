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
2. Firestore > Règles : collez le contenu de `firestore.rules`, puis Publier.
3. Paramètres du projet > Vos applications > Web : copiez `projectId` et `apiKey`.
4. Collez-les dans le bloc `RÉGLAGES` en bas de `index.html`, `merci.html` et `retractation.html`.

Sans ce réglage, la commande s'ouvre dans la messagerie du client, déjà rédigée.
Les commandes arrivent dans la collection `commandes`, les photos dans `commandes/…/photos`.

## 3. Paiement (Stripe)

1. Créez deux liens de paiement : Silhouette 19 €, Portrait 49 €. Désactivez l'option Managed Payments et le calcul automatique des taxes : sinon Stripe ajoute 20 % de TVA au prix affiché sur le site.
2. Après paiement, redirection vers `https://bicoquette.fr/merci.html`.
3. Collez les deux liens dans le bloc `RÉGLAGES` de `index.html`.

Tant qu'ils sont vides, le site prend des précommandes sans paiement.
Une commande `a-payer` n'est à fabriquer que si le paiement apparaît dans Stripe, avec le même numéro BQ-….
Dans `index.html`, les deux `InStock` annoncent à Google que la vente est ouverte. Pour revenir aux précommandes, videz les deux liens et remettez `PreOrder`.

Ne mettez jamais une clé secrète Stripe (`sk_…`) dans ces fichiers.

## 4. À compléter

- Les passages surlignés en jaune dans `mentions-legales.html` et `cgv.html`.
- L'adresse contact@bicoquette.fr, à créer.
- L'accusé de réception des rétractations, à envoyer par e-mail dès qu'une demande arrive.

## 5. Référencement

Google Search Console > ajoutez `bicoquette.fr` > envoyez `sitemap.xml`.
Si vous modifiez une page, changez sa date dans `sitemap.xml`.
