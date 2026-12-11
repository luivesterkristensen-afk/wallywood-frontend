import { addToCart } from "./components/addtilkurv.js"
import { favorite } from "./components/favorite.js"
import { genreFilter } from "./components/genreFilter.js"
import { plakaterSide } from "./plakater.js"

export async function plakatDetails(place, selectedElement) {
    place.innerHTML = ""

    const sideTitel = document.createElement("h1")
    sideTitel.className = "side-titel"
    sideTitel.textContent = "Plakater"
    place.appendChild(sideTitel)

    const layout = document.createElement("div")
    layout.className = "plakater-layout"

    await genreFilter(layout, (valgtSlug) => {
        plakaterSide(place, valgtSlug)
    })

    const section = document.createElement("section")
    section.className = "plakat-detaljer"
    section.innerHTML = `
    <div>
    <h2>${selectedElement.name}</h2>
    <p>${selectedElement.description}</p>
    <p class="pris">Pris: ${selectedElement.price} DKK</p>
    <div class="buttons">
    </div>
    </div>
    <img src="${selectedElement.image}" alt="${selectedElement.name}">
    `

    layout.appendChild(section)
    place.appendChild(layout)

    addToCart(section.querySelector(".buttons"))
    favorite(section.querySelector(".buttons"))
}