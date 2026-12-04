// imports
import { lesarticle } from "./API.js"
import { afficherlenobre, sumprimer, modifier } from "./afficher.js"
import { filtresing } from "./filters.js"
import { validation } from "./validation.js"
import { meteo, ville } from "./weather.js"


// getElements

const btnaj1 = document.getElementById("btn-ajout-1")
const btnsum = document.getElementById("close-settings")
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

const inputville = document.getElementById("ville")
const btnmeteo = document.getElementById("btn-recherche")
const nomville = document.getElementById("nomville")
const temperature = document.getElementById("temperature")
const vent = document.getElementById("vent")
const precipitation = document.getElementById("precipitation")
const conseil = document.getElementById("conseil")
const form_titre = document.getElementById("form-title")

const burger = document.getElementById("burger")
const menu = document.getElementById("menu")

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
    form_titre.textContent = "Ajouter une plante"
    fermer()
    formular.classList.remove("hidden")
})
btnsum.addEventListener("click", fermer)
btn_annuler.addEventListener("click", fermer)

burger.addEventListener("click", () => {
    menu.classList.toggle("hidden")
    menu.classList.toggle("flex")

    if (menu.classList.contains("hidden")) {
        burger.textContent = "☰"
        burger.setAttribute("aria-expanded", "false")
        burger.setAttribute("aria-label", "Ouvrir le menu")
    } else {
        burger.textContent = "✕"
        burger.setAttribute("aria-expanded", "true")
        burger.setAttribute("aria-label", "Fermer le menu")
    }
})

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
        console.log(plant.id)
        if (imodifier === null) {
            data.push(plant)
            alert("Plante ajoutée avec succès !")
        } else {
            let ancienne = data.find((p) => {
                return p.id === imodifier
            })
            if (!ancienne) return
            plant.id = imodifier
            plant.watering = ancienne.watering
            modifier(imodifier, data, plant)
            alert("Plante modifiér avec succès !")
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
        form_titre.textContent = "Modifier une plante"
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

btnmeteo.addEventListener("click", async() => {
    const nomVille = inputville.value.trim()
    if (nomVille === "") {
        nomville.textContent = "Meteo indisponible"
        temperature.textContent = ">-- C"
        vent.textContent = ">-- km/h"
        precipitation.textContent = ">-- mm"
        conseil.textContent = "Veuillez entrer le nom d'une ville."
        return
    }
    btnmeteo.textContent = "Recherche..."
    btnmeteo.disabled = true
    try {
        const meteoData = await ville(nomVille)

        const data = await meteo(meteoData.results[0].latitude, meteoData.results[0].longitude)

        nomville.textContent = meteoData.results[0].name
        temperature.textContent = `${data.temperature_2m} C`
        vent.textContent = `${data.wind_speed_10m} km/h`
        precipitation.textContent = `${data.precipitation} mm`
        if (data.precipitation > 0) {
            conseil.textContent = "Il pleut, pensez à protéger vos plantes "
        } else if (data.temperature_2m > 30) {
            conseil.textContent = "Arrosez les plantes tot le matin"
        } else if (data.wind_speed_10m > 30) {
            conseil.textContent = "Protégez vos plantes fragiles du vent"
        } else if (data.temperature_2m <= 5) {
            conseil.textContent = "Protegez vos plantes sensibles du froid"
        } else {
            conseil.textContent = "Conditions favorables pour les plantes"
        }
    } catch (error) {
        conseil.textContent = error.message
        nomville.textContent = "Meteo indisponible"
        temperature.textContent = ">-- C"
        vent.textContent = ">-- km/h"
        precipitation.textContent = ">-- mm"
    } finally {
        btnmeteo.textContent = "Rechercher"
        btnmeteo.disabled = false
    }
})