import { fetchData } from "../model/fetch.js"
import { addToCart } from "./components/addtilkurv.js"
import { plakatDetails } from "./plakater-detaljer.js"
import { favorite } from "./components/favorite.js"

export async function plakaterSide(place){
    place.innerHTML = ""
    const records = await fetchData("http://localhost:4000/posters")
    // filterGenre()
    const plakater = document.createElement("section")
    plakater.id = "plakater"
    plakater.innerHTML = `<h1>INDSÆT GENRE VARIABEL</h1><div></div>`
    const grid = plakater.querySelector("div")

    records.forEach(element => {
        const card = document.createElement("article")
        const image = document.createElement("img")
        const title = document.createElement("h3")
        const pris = document.createElement("p")

        image.addEventListener("click", (event) =>{
            plakatDetails(place, element)
        })

        title.textContent = element.name
        image.src = element.image
        pris.textContent = "Kr. " + element.price

        card.appendChild(image)
        card.appendChild(title)
        card.appendChild(pris)
        addToCart(card)
        favorite(card)

        grid.appendChild(card)


    });
    
    place.appendChild(plakater)
}
