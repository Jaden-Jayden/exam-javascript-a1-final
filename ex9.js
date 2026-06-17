function tableauDoubles(tab) {
	for (let i = 0; i < tab.length; i++) {
		console.log(`${tab[i] * 2}`);
	}
}

console.log(tableauDoubles([1, 2, 3, 4])); // Résultat attendu : [2, 4, 6, 8]
console.log(tableauDoubles([0, 5, -3])); // Résultat attendu : [0, 10, -6]
console.log(tableauDoubles([7])); // Résultat attendu : [14]
