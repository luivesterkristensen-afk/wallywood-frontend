import { addToCart } from "./components/addtilkurv.js"
import { favorite } from "./components/favorite.js"

export async function plakatDetails(place, selectedElement) {
    place.innerHTML = ""

    const details = `
    <section class="plakat-detaljer">
    <div>
    <h2>${selectedElement.name}</h2>
    <p>${selectedElement.description}</p>
    <p class="pris">Pris: ${selectedElement.price} DKK</p>
    <div class="buttons">
    </div>
    </div>
    <img src=${selectedElement.image}>
    </section>
    `

    place.innerHTML = details
    addToCart(place.querySelector(".buttons"))
    favorite(place.querySelector(".buttons"))
}