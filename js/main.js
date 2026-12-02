// imports
import { lesarticle } from "./kpi.js"
import { affichercarts, afficherlenobre } from "./afficher.js"
import { filtresing } from "./filters.js"
import { validation } from "./validation.js"

// getElements

const btnaj1 = document.getElementById("btn-ajout-1")
const btnsum = document.getElementById("btnsumprimer")
const btn_annuler = document.getElementById("btn-annuler")
const btnaj2 = document.getElementById("btnajout2")
const formular = document.getElementById("formular")
const formplante = document.getElementById("formplante")

const nomvalue = document.getElementById("nomvalue")
const scienvalue = document.getElementById("scienvalue")
const categorieform = document.getElementById("categorieform")
const expositionform = document.getElementById("expositionform")
const prixform = document.getElementById("prixform")
const quantiteform = document.getElementById("quantiteform")
const urlform = document.getElementById("urlform")


const datae = await lesarticle()
const data = datae.plants

// lisiners

btnaj1.addEventListener("click", () => {
    formular.classList.remove("hidden")
})
btnsum.addEventListener("click", () => {
    formular.classList.add("hidden")
})
btn_annuler.addEventListener("click", () => {
    formular.classList.add("hidden")
})

// les function
const recherche = filtresing(data)

function afficher() {
    recherche()
    afficherlenobre(data)
}
afficher()


// lisner 
formplante.addEventListener("submit", (e) => {
    e.preventDefault()
    if (validation()) {
        let plant = {
            id: "plat-" + Date.now(),
            name: nomvalue.value.trim(),
            scientificName: scienvalue.value.trim(),
            category: categorieform.value,
            exposition: expositionform.value,
            watering: "Non renseigne",
            quantity: Number(quantiteform.value),
            price: Number(prixform.value),
            image: urlform.value.trim()
        }
        data.push(plant)
        afficher()
        formplante.reset()
        $("#formplante").parsley().reset()
        formular.classList.add("hidden")
    } else {
        console.log("formulaire invalid")
    }
})