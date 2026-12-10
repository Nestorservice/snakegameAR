# WebXR — placement d’un modèle 3D

Prototype de réalité augmentée dans le navigateur. Malgré le nom du dépôt, la scène actuelle affiche une voiture 3D : le modèle suit le point détecté dans la scène, puis se fixe lorsqu’il est sélectionné. Ce dépôt ne présente pas un jeu Snake jouable.

## Code et ressources

- `src/index.ts` initialise Three.js et vérifie la prise en charge d’une session WebXR immersive.
- `src/scene.ts` gère la scène, la détection d’une surface et le placement du modèle.
- `assets/models/sports_car.glb` est le modèle chargé par la scène.

## Développement

`npm ci` installe les dépendances, `npm start` lance Webpack en développement et `npm run build` compile le projet. Pour essayer la réalité augmentée, il faut un appareil et un navigateur compatibles WebXR, ainsi qu’un contexte sécurisé selon le navigateur. Le placement sur appareil n’a pas été validé ici.

## Crédits

Adaptation de [Web AR Boilerplate](https://github.com/codemaker2015/web-ar-boilerplate) de Vishnu Sivan, accompagné de son guide « Develop your first Web AR app using WebXR and three.js ». Les métadonnées de licence du projet d’origine sont indiquées dans `package.json`.
