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

    const sideTitel = document.createElement("h1")
    sideTitel.className = "side-titel"
    sideTitel.textContent = "Plakater"
    place.appendChild(sideTitel)

    const layout = document.createElement("div")
    layout.className = "plakater-layout"

    await genreFilter(layout, (valgtSlug) => {
        plakaterSide(place, valgtSlug)
    })

    let genreNavn = "Alle plakater"
    if (genreSlug) {
        const tekst = genreSlug.replaceAll("-", " ")
        genreNavn = tekst.charAt(0).toUpperCase() + tekst.slice(1)
    }

    const plakater = document.createElement("section")
    plakater.id = "plakater"
    plakater.innerHTML = `<h1>${genreNavn} - ${records.length} plakater</h1><div></div>`
    const grid = plakater.querySelector("div")


    records.forEach(element => {
        const { name, image: imageUrl, price } = element

        const card = document.createElement("article")
        const image = document.createElement("img")
        const title = document.createElement("h3")
        const pris = document.createElement("p")
        const knapper = document.createElement("div")

        knapper.className = "buttons"

        image.addEventListener("click", (event) =>{
            window.location.hash = `#/plakater/${element.id}`
        })

        title.textContent = name
        image.src = imageUrl
        pris.textContent = "Kr. " + price

        addToCart(knapper)
        favorite(knapper)

        card.appendChild(image)
        card.appendChild(title)
        card.appendChild(pris)
        card.appendChild(knapper)

        grid.appendChild(card)

    });

    layout.appendChild(plakater)
    place.appendChild(layout)
}