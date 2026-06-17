function etudiantsAdmis(tabEtudiants) {
	for (let i = 0; i < tabEtudiants.length; i++) {
		console.log(`${tabEtudiants[i].note}`);
	}

	if (tabEtudiants.note <= 18) {
		tabEtudiants;
	} else {
		return "no";
	}
}

console.log(
	etudiantsAdmis([
		{ nom: "Alice", note: 15 },
		{ nom: "Bob", note: 8 },
		{ nom: "Clara", note: 10 },
	]),
);
// Résultat attendu : ["Alice", "Clara"]

console.log(
	etudiantsAdmis([
		{ nom: "Luis", note: 5 },
		{ nom: "Diego", note: 18 },
	]),
);
// Résultat attendu : ["Diego"]

console.log(etudiantsAdmis([]));
// Résultat attendu : []
