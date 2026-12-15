# TP 3.1 : analyser une application avec les Vue DevTools

**Objectif :** remettre en état l'application de réservation de salles du service. Elle fonctionne, mais elle a des anomalies : vous allez les retrouver avec les Vue DevTools et la console, puis les corriger.

## Mise en place

1. Sur la page GitHub de ce dépôt, cliquez sur le bouton « Code », puis « Download ZIP ». Décompressez le fichier et ouvrez le dossier dans VS Code.
2. Dans le terminal :

   ```powershell
   npm install
   npm run dev
   ```

3. Ouvrez http://localhost:5173, la console du navigateur (F12, onglet Console) et les Vue DevTools (le logo Vue en bas de la page).

Pour chaque anomalie : reproduisez le constat, cherchez la cause avec l'outil indiqué, corrigez, puis vérifiez le résultat attendu.

## Anomalie 1 : un avertissement sur la capacité

**Constat :** sur la page « Salles », la console affiche un avertissement `Invalid prop: type check failed for prop "capacity"`.

**Résultat attendu :** plus aucun avertissement sur la capacité.

1. Lisez l'avertissement en entier : il indique le composant concerné, le type attendu et le type reçu.
2. Dans le panneau Components des DevTools, cliquez sur chaque `RoomCard` et regardez sa prop `capacity` : une salle a une valeur différente des autres.
3. Corrigez la donnée de cette salle dans `src/data/rooms.js`.

## Anomalie 2 : le compteur de favoris

**Constat :** sous une salle, « Ajouter aux favoris » affiche bien l'étoile, mais l'en-tête reste à « Favoris : 0 ».

**Résultat attendu :** le compteur de l'en-tête suit chaque ajout et chaque retrait.

1. Dans le panneau Pinia des DevTools, ouvrez le store `favorites`, puis ajoutez un favori : le store est bien à jour. Le problème vient donc de l'affichage.
2. Dans `src/components/AppHeader.vue`, regardez comment `count` est récupéré depuis le store.
3. Corrigez comme vous l'avez fait au TP 2.1.

## Anomalie 3 : le filtrage

**Constat :** sur la page « Salles », videz la console, puis tapez une lettre dans la recherche : « Filtrage des salles » s'affiche deux fois. Un clic sur « Ajouter aux favoris » l'affiche aussi, alors que la recherche n'a pas changé.

**Résultat attendu :** une lettre tapée affiche le message une seule fois, et un clic sur un favori ne l'affiche plus.

1. Dans `src/pages/RoomsPage.vue`, trouvez `filteredRooms` : comment est-il déclaré, et combien de fois est-il utilisé dans le gabarit ?
2. Transformez-le pour que le résultat soit mis en cache et ne soit recalculé que quand la recherche ou le bâtiment change.
3. Videz la console et refaites les deux tests.

## Anomalie 4 : l'horloge

**Constat :** sur la page « Salles », la console affiche « Mise à jour de l'horloge » chaque seconde. Les messages continuent après être revenu à l'accueil.

**Résultat attendu :** les messages s'arrêtent dès qu'on quitte la page « Salles ».

1. Revenez à l'accueil et regardez le panneau Components : le composant `ClockWidget` n'existe plus, mais son code continue de tourner.
2. Dans `src/components/ClockWidget.vue`, trouvez ce qui est lancé dans `onMounted` et n'est jamais arrêté.
3. Arrêtez-le quand le composant est retiré de la page.

## Pour aller plus loin

Il reste trois anomalies dans l'application. À vous de trouver la cause.

**La page détail :** un clic sur le nom d'une salle affiche toujours « Cette salle n'existe pas. » Résultat attendu : « Salle Racine » affiche sa capacité et son équipement. Outil : le panneau Router des DevTools, regardez le type de `params.id`.

**Des clés en double :** choisissez « Bâtiment B », puis « Tous les bâtiments » : la console affiche `Duplicate keys found during update`. Résultat attendu : plus d'avertissement en changeant de bâtiment. Outil : la console, puis le `v-for` de la page.

**Le chargement des pages :** arrêtez le serveur et lancez `npm run build`. Toute l'application est dans un seul fichier JavaScript. Résultat attendu : un fichier séparé pour la page des salles et pour la page détail. Outil : la liste des fichiers affichée par le build.
