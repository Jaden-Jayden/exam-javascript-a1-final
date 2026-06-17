function elementsCommuns(tab1, tab2) {
	var i = 0,
		j = 0,
		res = [],
		xLen = tab1.length,
		yLen = tab2.length;

	tab1.sort();
	tab2.sort();

	while (i < xLen && j < yLen) {
		if (tab1[i] < tab2[j]) {
			i++;
		} else if (tab2[j] < tab1[i]) {
			j++;
		} else {
			res.push(tab1[i]);
			i++;
			j++;
		}
	}

	return res;
}

console.log(elementsCommuns([1, 2, 3], [2, 3, 4])); // Résultat attendu : [2, 3]
console.log(elementsCommuns([1, 2, 3, 4], [5, 6])); // Résultat attendu : []
console.log(elementsCommuns(["a", "b", "c"], ["c", "a"])); // Résultat attendu : ["a", "c"]
