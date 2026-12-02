var display = function () {
  asso = {'Marino': 'Laura', 'Laura': 'Marino', 'Beatrice': 'Lucien', 'Lucien': 'Beatrice'};
  nom = document.querySelector('input[name="personne"]:checked').value;
  resultDisplay = document.getElementById("resultDisplayInput");
  resultDisplay.value = asso[nom];
};