console.log("Tere!")

const products = ["Õunad", "Piim", "Leib", "Juust", "Tomatid", "Kanafilee", "Muna", "Sibul", "Apelsinid", "Riis", 
    "Jogurt", "Kartul", "Kalafilee", "Pasta", "Jogurtijook", "Porgandid", "Virsikud", "Pähklid", "Rosinad", "Kapsas", 
    "Kreeka jogurt", "Veiseliha", "Banaanid", "Oliivid", "Mandlid", "Magus kartul", "Greibid"];

    console.log(products[0])

for (let i = 0; i < products.length; i++) {
    const prod = products[i];
    console.log(prod)
}

let j = 0

while (j < products.length) {
    console.log(products[j])
    j++
}