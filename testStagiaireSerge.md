# Questionnaire sur le code JavaScript -

#### 1. Quels sont les trois tableaux déclarés au début du code ? Et que contiennent-ils ?
**Indice :** Regardez les premières lignes du code qui commencent par `let`.
- Les trois tableaux sont `sections`, `containers` et `cards`.
- Dans `sections` il y a juste un titre comme propriété, dans `containers` il y a un titre et un index et dans `card` il y a un titre, une description et un index.

#### 2. Quel élément HTML est utilisé pour afficher tout le contenu de l'application ?
**Indice :** Cherchez la ligne qui utilise `document.getElementById`.
- C'est l'`ID -> content` de la balise `main`.

#### 3. Qu'est-ce que fait la fonction `prompt()` utilisée dans le code ?
**Indice :** Cette fonction apparaît plusieurs fois dans le code, notamment dans les fonctions comme `addSection()`.
- La fonction `prompt()` permet d'intérroger l'utilisateur, ici pour définir des titres ou donner une description, ainsi que confirmer une action.

#### 4. Combien de propriétés (ou "clés") contient un objet dans le tableau `sections` ?
**Indice :** Regardez la structure d'un objet section au début du code.
- une seule propriété: `title`

---

### Fonctions d'ajout

#### 5. Que fait la fonction `addSection()` ?
**Indice :** Cette fonction se termine par un appel à `renderPage()`.
- Cette fonction sert à ajouter une nouvelle section. Elle la nomme, puis l'ajoute dans le tableau `sectons`.

#### 6. À quoi sert la condition `if (!sectionTitle) return;` dans la fonction `addSection()` ?
**Indice :** Réfléchissez à ce qui se passe si l'utilisateur clique sur "Annuler" dans la boîte de dialogue prompt.
- Si rien n'est rentré dans le prompt (ou si l'utilisateur annule) rien ne se passe, la section ne se créait pas.

#### 7. Quelle méthode de tableau est utilisée pour ajouter un nouvel élément dans le tableau `sections` ?
**Indice :** C'est une méthode qui permet d'ajouter un élément à la fin d'un tableau.
- c'est avec la méthode `push`.

#### 8. Quelles informations sont demandées à l'utilisateur lors de l'ajout d'une carte avec la fonction `addCard()` ?
**Indice :** La fonction `addCard()` appelle `prompt()` deux fois.
- Il est demandé le `titre`et la `description` de la nouvelle carde.

---

### Fonctions de modification

#### 9. Quand on modifie une section avec la fonction `editSection()`, quelle information peut-on changer ?
**Indice :** Regardez ce qui est demandé à l'utilisateur et ce qui est modifié dans l'objet section.
- On peut changer le `titre`.

#### 10. Examinez cette ligne : `const section = sections[sectionIndex];` dans la fonction `editSection()`. Que fait-elle ?
**Indice :** Pensez à l'accès aux éléments d'un tableau avec les crochets `[]`.
- On déclare la variable `section` dans laquelle on stocke l'index selectionné (dans le tableau `setions`) qui va être modifié.

#### 11. Dans la fonction `editCard()`, comment les nouvelles valeurs sont-elles appliquées à la carte ?
**Indice :** Regardez les dernières lignes de la fonction, après les prompts.
- En faisant appele à `renderPage()`.

#### 12. Pourquoi la fonction `editContainer()` vérifie-t-elle si `container` existe avec `if (!container) return;` ?
**Indice :** Pensez à ce qui pourrait se passer si `containerIndex` n'est pas valide.
- Je ne sais pas, puisque chaque bouton `modifier` est associé à son propre contenaire.

---

### Fonctions de suppression

#### 13. Que fait la fonction `confirm()` utilisée dans les fonctions de suppression ?
**Indice :** Elle est utilisée avant de supprimer un élément.
- Elle ouvre une boite de dialogue.

#### 14. Quelle méthode de tableau est utilisée pour supprimer un élément dans `deleteSection()` ?
**Indice :** Cette méthode permet de supprimer un certain nombre d'éléments à partir d'un index donné.
- La méthode `splice`.

#### 15. Dans la fonction `deleteContainer()`, qu'arrive-t-il aux cartes qui étaient dans le conteneur supprimé ?
**Indice :** Regardez comment le tableau `cards` est modifié après la suppression d'un conteneur.
- Elles sont supprimées.

#### 16. Pourquoi doit-on ajuster les propriétés `containerIndex` des cartes après avoir supprimé un conteneur ?
**Indice :** Pensez à ce qui arrive aux indices des éléments dans un tableau après la suppression d'un élément.
- Pour supprimer les cartes qui correspondent au conteneur supprimé.

---

### Rendu de la page

#### 17. Quelle est la première chose que fait la fonction `renderPage()` ?
**Indice :** C'est une action qui vide le contenu HTML existant.
- Elle réinnitialise l'affichage du `<main>`

#### 18. Comment crée-t-on un nouvel élément HTML en JavaScript ?
**Indice :** Cherchez la méthode qui commence par "create" dans le code.
- Avec la méthode `createElement()`

#### 19. Comment ajoute-t-on une classe CSS à un élément HTML en JavaScript ?
**Indice :** Regardez ce qui se passe juste après la création d'un élément avec `document.createElement()`.
- Soit avec la méthode `className=""` ou `classList.add()`.

#### 20. Comment ajoute-t-on du contenu HTML à l'intérieur d'un élément ?
**Indice :** C'est une propriété qui permet de définir le contenu HTML d'un élément.
- Avec la méthode `innerHTML`.

#### 21. Comment ajoute-t-on un élément HTML comme enfant d'un autre élément ?
**Indice :** C'est une méthode qui se termine par "Child".
- Avec la méthode `appendChild`.

#### 22. Examinez cette ligne : `containers.filter(container => container.sectionIndex === sectionIndex)`. Que fait la méthode `filter()` ?
**Indice :** C'est une méthode qui crée un nouveau tableau avec seulement certains éléments.
- Elle créait un nouveau tableau avec les éléments qui ont une sectionIndex correspondant.

---

### Organisation et événements

#### 23. Comment le code sait-il quels conteneurs appartiennent à quelle section ?
**Indice :** Chaque conteneur a une propriété qui indique à quelle section il appartient.
- Grace à la propriété `sectionIndex` du tableau `containers`.

#### 24. Comment le code sait-il quelles cartes appartiennent à quel conteneur ?
**Indice :** Similaire à la question précédente, chaque carte a une propriété qui indique son conteneur.
- Grace à la propriété `containerIndex` du tableau `cards`.

#### 25. Quelle méthode est utilisée pour exécuter une fonction quand on clique sur un bouton ?
**Indice :** Regardez les attributs ajoutés aux balises `<button>` dans le HTML généré.
- Avec la méthode `onclick`.

#### 26. Quand la fonction `renderPage()` est-elle appelée dans le code ?
**Indice :** Cherchez toutes les occurrences de `renderPage()` dans le code.
- En dernière ligne de la fonction.

#### 27. Quelle fonction est exécutée quand la page se charge ?
**Indice :** Cherchez l'événement `DOMContentLoaded`.
- la fonction `renderPage()`.

---

### Application pratique

#### 28. Si vous avez 2 sections et que vous supprimez la première, que devient la propriété `sectionIndex` des conteneurs qui étaient dans la deuxième section ?
**Indice :** Regardez le code qui met à jour les index dans la fonction `deleteSection()`.
- Ils se décrémentent.

#### 29. Si on ajoute une nouvelle carte, comment le code sait dans quel conteneur la placer ?
**Indice :** Regardez le paramètre de la fonction `addCard()` et ce qu'elle en fait.
- Il le place dans le conteneur correspondant grace à `containerIndex`.

#### 30. Que se passerait-il si on supprimait la ligne `renderPage();` à la fin de chaque fonction d'ajout, de modification et de suppression ?
**Indice :** Pensez à ce qui permet de voir les changements sur la page.
- Rien, on aurait pas de nouvel ajout.