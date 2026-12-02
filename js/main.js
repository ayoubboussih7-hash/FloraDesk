import { lesarticle } from "./kpi.js"
import { affichercarts, afficherlenobre } from "./afficher.js"
import { filtresing } from "./filters.js"
const btnaj1 = document.getElementById("btn-ajout-1")
const btnsum = document.getElementById("btnsumprimer")
const btn_annuler = document.getElementById("btn-annuler")
const btnaj2 = document.getElementById("btnajout2")
const formular = document.getElementById("formular")

const datae = await lesarticle()
const data = datae.plants

btnaj1.addEventListener("click", () => {
    formular.classList.remove("hidden")
})
btnsum.addEventListener("click", () => {
    formular.classList.add("hidden")
})
btn_annuler.addEventListener("click", () => {
    formular.classList.add("hidden")
})

function afficher() {
    affichercarts(data)
    afficherlenobre(data)
}
afficher()
filtresing(data)