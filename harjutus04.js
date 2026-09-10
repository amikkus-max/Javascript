console.log("Tere!")

const products = ["Õunad", "Piim", "Leib", "Juust", "Tomatid", "Kanafilee", "Muna", "Sibul", "Apelsinid", "Riis", 
    "Jogurt", "Kartul", "Kalafilee", "Pasta", "Jogurtijook", "Porgandid", "Virsikud", "Pähklid", "Rosinad", "Kapsas", 
    "Kreeka jogurt", "Veiseliha", "Banaanid", "Oliivid", "Mandlid", "Magus kartul", "Greibid"];

    console.log(products[0])

for (let i = 0; i < products.length; i++) {
    const prod = products[i];
//    console.log(prod)
}

let j = 0

while (j < products.length) {
//    console.log(products[j])
    j++
}

products.forEach(prod => {
//    console.log(prod)
});

// Erinevad funktsioonid
// Koosta kaks funktsiooni, mis väljastavad sinu nime (ilma ühegi argumendita). Kasuta klassikaslist ja noolefunktsioone.
// Argumendiga funktsioon
// Kirjuta funktsioon nimega `kuupaevEesti`, mis kuvab konsoolile praeguse kuupäeva ja kuu eesti keeles. Argumendiks kuupäev kujul 19.07.23

function nimi() {
    console.log("Karin1")
} 

const nimi2 = () => {
    console.log("Karin2")
}

nimi()
nimi2()

const kuupaevEesti = () => {
    const options = {
        year: "numeric",
        month: "long",
        day: "numeric",
    }

    today = new Date
    console.log(today.toLocaleDateString("et-EE", options))
}

kuupaevEesti()

// Teadmata hulk
// Kirjuta funktsioon, mis võtab siseniks kasutajalt teadmata hulga täisarve ning tagastab nende koguarvu ning keskmise.

const kokku = (...nr) => {
    summa = 12
    nr.forEach(e => {
        summa += e
    })
    keskmine = summa/nr.length
    console.log(summa, keskmine)
}

kokku(50, 12, 23)

