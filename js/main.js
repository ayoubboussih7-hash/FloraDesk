// imports
import { lesarticle } from "./kpi.js"
import { afficherlenobre, sumprimer, modifier } from "./afficher.js"
import { filtresing } from "./filters.js"
import { validation } from "./validation.js"
import { meteo, ville } from "./weather.js"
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
const conterner = document.getElementById("plants-container")
const messagetext = document.getElementById("messageerror")
const loader = document.getElementById("loader")

// try catch 

let imodifier = null
loader.classList.remove("hidden")
btnaj1.disabled = true
let data = []

try {
    const datae = await lesarticle()
    data = datae.plants
    await new Promise((resolve) => setTimeout(resolve, 2000))
    btnaj1.disabled = false
} catch (error) {
    messagetext.classList.remove("hidden")
    btnaj1.disabled = true
    console.log(error)
} finally {
    loader.classList.add("hidden")
}


// lisiners

btnaj1.addEventListener("click", () => {
    fermer()
    formular.classList.remove("hidden")
})
btnsum.addEventListener("click", fermer)
btn_annuler.addEventListener("click", fermer)

// les function
const recherche = filtresing(data)

function afficher() {
    recherche()
    afficherlenobre(data)
}
if (messagetext.classList.contains("hidden")) {
    afficher()
}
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
        if (imodifier === null) {
            data.push(plant)
        } else {
            let ancienne = data.find((p) => {
                return p.id === imodifier
            })
            if (!ancienne) return
            plant.id = imodifier
            plant.watering = ancienne.watering
            modifier(imodifier, data, plant)
        }
        afficher()
        fermer()
    } else {
        console.log("formulaire invalid")
    }
})
conterner.addEventListener("click", (e) => {
    let btn = e.target.closest("button")
    if (!btn) return

    let id = btn.dataset.id

    if (btn.classList.contains("supprimer")) {
        if (confirm("Voulez-vous supprimer cette plante ?")) {
            sumprimer(data, id)
            afficher()
        }
    } else if (btn.classList.contains("modifier")) {
        let plant = data.find((p) => {
            return p.id === id
        })
        if (!plant) return
        imodifier = id
        nomvalue.value = plant.name
        scienvalue.value = plant.scientificName
        categorieform.value = plant.category
        expositionform.value = plant.exposition
        prixform.value = plant.price
        quantiteform.value = plant.quantity
        urlform.value = plant.image

        btnaj2.textContent = "Modifier"
        formular.classList.remove("hidden")
    }
})

function fermer() {
    formular.classList.add("hidden")
    formplante.reset()
    $("#formplante").parsley().reset()
    imodifier = null
    btnaj2.textContent = "+ Ajouter"
}

try {
    const meteoData = await ville("Casablanca")
    const latitude = meteoData.results[0].latitude
    const longitude = meteoData.results[0].longitude
    const currentWeather = await meteo(latitude, longitude)
    console.log(currentWeather)
} catch (error) {
    console.error("Erreur lors de la récupération des données météorologiques :", error)
}