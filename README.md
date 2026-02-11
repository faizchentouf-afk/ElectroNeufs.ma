# ElectroNeuf.ma - Site E-commerce Électroménager

Site web complet pour la vente d'électroménager au Maroc, inspiré de ElectroPlus.ma avec une identité unique.

## 📁 Fichiers du Site

- `index.html` - Page d'accueil
- `refrigerateurs.html` - Page catégorie Réfrigérateurs avec filtres
- `styles.css` - Feuille de style CSS principale
- `script.js` - JavaScript pour interactions
- `README.md` - Ce fichier

## ✨ Fonctionnalités

✅ **Navigation complète**
- Menu latéral avec catégories/sous-catégories déroulantes
- Header sticky avec recherche
- Panier interactif

✅ **Pages de catégories**
- Filtres avancés (Prix, Marque, Capacité, Classe énergétique)
- Grille de produits responsive
- Badges promo (Nouveau, -X%, Top Vente)

✅ **Bouton WhatsApp**
- Fixe en bas à droite
- Lien direct : +212 666-943-840

✅ **Design moderne**
- Animations fluides
- Responsive (mobile, tablette, desktop)
- Couleurs distinctives

## 🚀 Déploiement sur Vercel

### Méthode 1 : Drag & Drop (RECOMMANDÉ)

1. Allez sur **https://vercel.com/new**
2. Connectez-vous (GitHub, Google ou Email)
3. Glissez-déposez TOUS les fichiers :
   - index.html
   - refrigerateurs.html
   - styles.css
   - script.js
4. Cliquez sur **"Deploy"**
5. Attendez 30 secondes... ✨ Votre site est en ligne !

### Méthode 2 : Via GitHub

1. Créez un compte sur **https://github.com**
2. Créez un nouveau repository "electroneuf-website"
3. Uploadez tous les fichiers
4. Sur Vercel : **"Import Git Repository"**
5. Sélectionnez votre repository
6. Cliquez sur **"Deploy"**

### Méthode 3 : CLI

```bash
npm i -g vercel
cd dossier-du-site
vercel
```

## 📞 Contact WhatsApp

Le bouton WhatsApp est configuré avec le numéro : **+212 666-943-840**

Pour changer le numéro, recherchez `https://wa.me/212666943840` dans les fichiers HTML et remplacez-le.

## 🎨 Personnalisation

### Modifier les couleurs
Dans `styles.css`, ligne 2-8 :
```css
:root {
    --primary-color: #0066CC;  /* Bleu principal */
    --secondary-color: #00A86B; /* Vert */
    --accent-color: #FF6B35;    /* Orange/Corail */
}
```

### Ajouter des produits
Dans `refrigerateurs.html`, copiez le bloc `.product-card` et modifiez :
- `data-brand` : marque
- `data-price` : prix
- `data-capacity` : capacité
- Texte et images

## 📱 Pages à Créer

Le site est prêt pour :
- machines-laver.html
- televiseurs.html
- climatiseurs.html
- etc.

Copiez `refrigerateurs.html` et changez le contenu !

## 🌐 Votre Site Sera Accessible

Après déploiement sur Vercel, vous aurez une URL comme :
- `https://electroneuf.vercel.app`
- Personnalisable en :
  - `https://electroneuf-ma.vercel.app`
  - Ou votre propre domaine

## 💡 Support

Besoin d'aide ? WhatsApp : +212 666-943-840

---

**ElectroNeuf.ma** - Votre expert en électroménager au Maroc 🇲🇦
