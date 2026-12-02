const container = document.getElementById("plants-container")
export function affichercarts(plants) {
    let html = ""
    for (let i = 0; i < plants.length; i++) {
        let plant = plants[i]
        console.log(plant.quantity <= 0, plant.quantity)
        if (plant.quantity < 0) {
            continue
        } else if (plant.quantity <= 5) {
            html += `
        <article class ="border border-gray-200 rounded-xl overflow-hidden bg-white ahdow-sm hover:scale-108">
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
                       <button class="bg"
                       
                       data-id="${plant.id}">✏️</button>
                       <button data-id="${plant.id}">🗑️</button>
                    </div>
                </div>
            </div>
        </article>`
        } else {
            html += `
        <article class ="border border-gray-200 rounded-xl overflow-hidden bg-white ahdow-sm hover:scale-108">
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
                       <button class="bg"
                       
                       data-id="${plant.id}">✏️</button>
                       <button data-id="${plant.id}">🗑️</button>
                    </div>
                </div>
            </div>
        </article>`
        }
    }
    container.innerHTML = html
}