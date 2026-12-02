import { affichercarts } from "./afficher.js"

const input = document.getElementById("inprecherche")
const messagetext = document.getElementById("messagetext")
const categorie = document.getElementById("categorie")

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
        console.log(resolt)
        affichercarts(resolt)
    }
    input.addEventListener("input", recherche)
    categorie.addEventListener("change", recherche)
}