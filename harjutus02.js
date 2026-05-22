// Harjutus 10
// Klassikaline funktsion

function teremaailm(nimi) {
    console.log("tere " + nimi)
    console.log(`Tere ${nimi}`)
}

teremaailm("kala")

// Anonüümne funktsioon

const terejalle = function(nimi) {
    console.log("tere " + nimi)
}

terejalle("kosmos")

// Noolefunktsioon

tere = nimi => {
    console.log("tere " + nimi)
}

tere("kapsas")

// Ülessanne 9
// Argumendiga funktsioon
// Kirjuta funktsioon nimega `kuupaevEesti`, mis kuvab konsoolile praeguse kuupäeva ja kuu eesti keeles. Argumendiks kuupäev kujul 19.07.23

kuupaevEesti = kp => {
    kuud = ["" , "jaanuar" , "veebruar"]
    kuu = kuud[parseInt(kp.split(".")[1])]
    console.log(kuu)
}
kuupaevEesti("19.01.23")

// 4. Salajane sõnum
// Kirjuta noolefunktsioon nimega salajaneSonum, mis võtab sisendiks sõnumi stringi ning tagastab selle sõnumi põhjal salajase versiooni. Salajase versiooni loomiseks asendatakse kõik täishäälikud (vokaalid) tärniga (*), jättes konsonandid muutumatuks.

salajaneSonum = sona => {
    let uussona = ""
    let vokaalid = "aeiouõäöüAEIOUÕÄÖÜ"
    for (let i = 0; i < sona.length; i++) {
        const taht = sona[i]
        if (vokaalid.includes(taht)) {
            uussona += "*"
        } else {
            uussona += taht
        }  
    }
    console.log(uussona)
}
sona = "noolefunktsioon"
salajaneSonum(sona)