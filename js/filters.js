import { affichercarts } from "./afficher.js"

const input = document.getElementById("inprecherche")
const messagetext = document.getElementById("messagetext")
const categorie = document.getElementById("categorie")
const tri = document.getElementById("tri")
export function filtresing(data) {
    function recherche() {
        let variable = input.value.toLowerCase().trim()
        let resolt = data.filter((plant) => {
            return plant.name.toLowerCase().includes(variable) || plant.scientificName.toLowerCase().includes(variable)
        })
        if (categorie.value !== "") {
            resolt = resolt.filter((plant) => {
                return plant.category === categorie.value
            })
        }
        if (resolt.length === 0) {
            messagetext.classList.remove("hidden")
        } else {
            messagetext.classList.add("hidden")
        }
        if (tri.value === "az") {
            resolt.sort((a, b) => a.name.localeCompare(b.name))
        } else if (tri.value === "za") {
            resolt.sort((a, b) => b.name.localeCompare(a.name))
        } else if (tri.value === "prixplus") {
            resolt.sort((a, b) => a.price - b.price)
        } else if (tri.value === "prixmoins") {
            resolt.sort((a, b) => b.price - a.price)
        } else if (tri.value === "quantiteplus") {
            resolt.sort((a, b) => a.quantity - b.quantity)
        } else if (tri.value === "quantitemoins") {
            resolt.sort((a, b) => b.quantity - a.quantity)
        }
        console.log(resolt)
        affichercarts(resolt)
    }
    input.addEventListener("input", recherche)
    categorie.addEventListener("change", recherche)
    tri.addEventListener("change", recherche)
    return recherche
}