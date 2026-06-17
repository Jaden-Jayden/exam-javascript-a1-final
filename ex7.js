function trouverMaximum(tab) {
	let num = 0;
  for (let i = 0; i < tab.length; i++){
    if (tab[i] >= num){
      num = tab[i];
    }
  }
  return num;
}

console.log(trouverMaximum([3, 1, 7, 2, 9])); // Résultat attendu : 9
console.log(trouverMaximum([10, -5, 3, 0])); // Résultat attendu : 10
console.log(trouverMaximum([42])); // Résultat attendu : 42
