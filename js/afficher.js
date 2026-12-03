const container = document.getElementById("plants-container")
const referonce = document.getElementById("referonce")
const totalquon = document.getElementById("totalquon")
const totalprice = document.getElementById("totalprice")

export function affichercarts(plants) {
    let html = ""
    for (let i = 0; i < plants.length; i++) {
        let plant = plants[i]
        if (plant.quantity < 0) {
            continue
        } else if (plant.quantity <= 5) {
            html += `
        <article class="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm w-full md:hover:scale-105">
          <div class="relative">
             <img src="${plant.image}" alt="${plant.name}" class="w-full h-32 object-cover">
             <span class="absolute top-20 right-2 bg-green-100 rounded-full px-3 py-1 text-xs">${plant.category}</span>
          </div>
          <div class="p-3">
               <h3 class="font-bold">${plant.name}</h3>
               <p class="text-xs italic text-gray-500">
                  ${plant.scientificName}
               </p>
                <p class="font-semibold text-red-600">
                     Stock : ${plant.quantity} Stock critique
                </p>
                <div class="flex justify-between items-center mt-2">
                   <span class="font-bold">${plant.price} DH </span>
                   <div class="flex gap-2">
                       <button class="modifier" data-id="${plant.id}">
                          <svg class="w-5 hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                           <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                           </svg>
                       </button>
                       <button class="supprimer w-4 hover:scale-110" data-id="${plant.id}">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 64"><defs><style>.cls-1{fill:#ff2400;}.cls-2{fill:#ba1d08;}</style></defs><title>Trash Can</title><g id="Layer_2" data-name="Layer 2"><g id="Layer_1-2" data-name="Layer 1"><path class="cls-1" d="M42.48,64h-29a6,6,0,0,1-6-5.5L4,16H52L48.46,58.5A6,6,0,0,1,42.48,64Z"/><path class="cls-2" d="M52,8H38V6a6,6,0,0,0-6-6H24a6,6,0,0,0-6,6V8H4a4,4,0,0,0-4,4v4H56V12A4,4,0,0,0,52,8ZM22,6a2,2,0,0,1,2-2h8a2,2,0,0,1,2,2V8H22Z"/><path class="cls-2" d="M28,58a2,2,0,0,1-2-2V24a2,2,0,0,1,4,0V56A2,2,0,0,1,28,58Z"/><path class="cls-2" d="M38,58h-.13A2,2,0,0,1,36,55.88l2-32a2,2,0,1,1,4,.25l-2,32A2,2,0,0,1,38,58Z"/><path class="cls-2" d="M18,58a2,2,0,0,1-2-1.87l-2-32a2,2,0,0,1,4-.25l2,32A2,2,0,0,1,18.13,58Z"/></g></g></svg>
                       </button>
                    </div>
                </div>
            </div>
        </article>`
        } else {
            html += `
        <article class="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm w-full md:hover:scale-105">
          <div class="relative">
             <img src="${plant.image}" alt="${plant.name}" class="w-full h-32 object-cover">
             <span class="absolute top-20 right-2 bg-green-100 rounded-full px-3 py-1 text-xs">${plant.category}</span>
          </div>
          <div class="p-3">
               <h3 class="font-bold">${plant.name}</h3>
               <p class="text-xs italic text-gray-500">
                  ${plant.scientificName}
               </p>
                <p class="font-semibold text-green-600">
                     Stock : ${plant.quantity}
                </p>
                <div class="flex justify-between items-center mt-2">
                   <span class="font-bold">${plant.price} DH </span>
                   <div class="flex gap-2">
                       <button class="modifier" data-id="${plant.id}">
                          <svg class="w-5 hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                           <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                           </svg>
                       </button>
                       <button class="supprimer w-4 hover:scale-110" data-id="${plant.id}">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 64"><defs><style>.cls-1{fill:#ff2400;}.cls-2{fill:#ba1d08;}</style></defs><title>Trash Can</title><g id="Layer_2" data-name="Layer 2"><g id="Layer_1-2" data-name="Layer 1"><path class="cls-1" d="M42.48,64h-29a6,6,0,0,1-6-5.5L4,16H52L48.46,58.5A6,6,0,0,1,42.48,64Z"/><path class="cls-2" d="M52,8H38V6a6,6,0,0,0-6-6H24a6,6,0,0,0-6,6V8H4a4,4,0,0,0-4,4v4H56V12A4,4,0,0,0,52,8ZM22,6a2,2,0,0,1,2-2h8a2,2,0,0,1,2,2V8H22Z"/><path class="cls-2" d="M28,58a2,2,0,0,1-2-2V24a2,2,0,0,1,4,0V56A2,2,0,0,1,28,58Z"/><path class="cls-2" d="M38,58h-.13A2,2,0,0,1,36,55.88l2-32a2,2,0,1,1,4,.25l-2,32A2,2,0,0,1,38,58Z"/><path class="cls-2" d="M18,58a2,2,0,0,1-2-1.87l-2-32a2,2,0,0,1,4-.25l2,32A2,2,0,0,1,18.13,58Z"/></g></g></svg>
                       </button>
                    </div>
                </div>
            </div>
        </article>`
        }
    }
    container.innerHTML = html
}

export function afficherlenobre(data) {
    referonce.textContent = data.length

    const totalquo = data.reduce((acc, plant) => {
        return acc + plant.quantity
    }, 0)
    const totalmony = data.reduce((acc, plant) => {
        return acc + (plant.price * plant.quantity)
    }, 0)
    totalprice.textContent = `${totalmony} DH`
    totalquon.textContent = totalquo
}

export function sumprimer(data, id) {
    const index = data.findIndex((plant) => {
        return plant.id === id
    })
    if (index !== -1) {
        data.splice(index, 1)
    }
}
export function modifier(id, data, plant) {
    const index = data.findIndex((p) => {
        return p.id === id
    })
    if (index !== -1) {
        data[index] = plant
    }
}