import { fetchData } from "../model/fetch.js"
import { addToCart } from "./components/addtilkurv.js"
import { plakatDetails } from "./plakater-detaljer.js"
import { favorite } from "./components/favorite.js"
import { genreFilter } from "./components/genreFilter.js"

export async function plakaterSide(place, genreSlug = ""){
    place.innerHTML = ""

    let url = "http://localhost:4000/posters"

    if (genreSlug) {
        url = url + "?genre=" + genreSlug
    }

    const records = await fetchData(url)

    await genreFilter(place, (valgtSlug) => {
        return plakaterSide(place, valgtSlug)
    })
    const plakater = document.createElement("section")
    plakater.id = "plakater"
    plakater.innerHTML = `<h1>INDSÆT GENRE VARIABEL</h1><div></div>`
    const grid = plakater.querySelector("div")


    records.forEach(element => {
        const { name, image: imageUrl, price } = element

        const card = document.createElement("article")
        const image = document.createElement("img")
        const title = document.createElement("h3")
        const pris = document.createElement("p")

        image.addEventListener("click", (event) =>{
            window.location.hash = `#/plakater/${element.id}`
        })

        title.textContent = name
        image.src = imageUrl
        pris.textContent = "Kr. " + price

        card.appendChild(image)
        card.appendChild(title)
        card.appendChild(pris)
        addToCart(card)
        favorite(card)

        grid.appendChild(card)

    });
    
    place.appendChild(plakater)
}
