// const kaardid = document.querySelectorAll(".card")
// const pealkiri = document.querySelectorAll("h5")
// const kirj = document.querySelectorAll("p")
// const loend = document.querySelectorAll("li")

// loend.forEach(e => {
//     if (e.textContent.includes("Tehtud")) {
//         e.classList.add("list-group-item-warning")
//     }
// });

// i = 0

// kaardid.forEach(kaart => {
// //    console.log(kaart.querySelector("img").getAttribute("data-title"))
//     let nimi = kaart.querySelector("img").getAttribute("data-title")
//     let kirjeldus = kaart.querySelector("img").getAttribute("data-description")
//     pealkiri[i].innerHTML = nimi
//     kirj[i].innerHTML = kirjeldus
//     i += 1
// });

const kaardid = document.querySelectorAll(".card")
const pealkiri = document.querySelectorAll("h5")
const kirj = document.querySelectorAll("p")
const loend = document.querySelectorAll("li")

loend.forEach(e => {
    if (e.textContent.includes("Tehtud")) {
        e.classList.add("list-group-item-warning")
    }
});


kaardid.forEach(kaart => {
const kaardid = document.querySelectorAll(".card")
const pealkiri = document.querySelectorAll("h5")
const kirj = document.querySelectorAll("p")
const loend = document.querySelectorAll("li")
//    console.log(kaart.querySelector("img").getAttribute("data-title"))
    let nimi = kaart.querySelector("img").getAttribute("data-title")
    let kirjeldus = kaart.querySelector("img").getAttribute("data-description")
    pealkiri.innerHTML = nimi
    kirj.innerHTML = kirjeldus

});



// kaardid.forEach(kaart => {
//     const img = kaart.querySelector("img");
//     const kaartPealkiri = kaart.querySelector("h5");
//     const kaartKirjeldus = kaart.querySelector("p");

//     if (img && kaartPealkiri && kaartKirjeldus) {
//         kaartPealkiri.innerHTML = img.getAttribute("data-title");
//         kaartKirjeldus.innerHTML = img.getAttribute("data-description");
//     }
// });