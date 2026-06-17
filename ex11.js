function trouverMoinsCher(tabProduits) {
	console.log(Math.min(tabProduits));
}

console.log(
	trouverMoinsCher([
		{ nom: "Télévision", prix: 499 },
		{ nom: "Casque audio", prix: 89 },
		{ nom: "Smartphone", prix: 649 },
	]),
);
// Résultat attendu : { nom: "Casque audio", prix: 89 }

console.log(
	trouverMoinsCher([
		{ nom: "Souris", prix: 25 },
		{ nom: "Clavier", prix: 75 },
	]),
);
// Résultat attendu : { nom: "Souris", prix: 25 }
