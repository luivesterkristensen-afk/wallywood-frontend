
import { fetchData } from "../../model/fetch.js"
import { farvoritSection } from "../favoritsection.js"

export async function genreFilter(place, selectGenre) {
    const genres = await fetchData("http://localhost:4000/genres")
    const sidebar = document.createElement("aside")
    sidebar.className = "genre-filter"
    sidebar.innerHTML = "<h2>Filtre</h2><h3>Genre</h3><ul></ul>"
    // FINDER UL inde i sidebar
    const list = sidebar.querySelector("ul")

    genres.forEach(genre => {
        const item = document.createElement("li")
        const button = document.createElement("button")

        button.innerHTML = genre.title

        button.addEventListener("click", () => {
            selectGenre(genre.slug)
        })

        
        item.appendChild(button)
        list.appendChild(item)
    })

    
    await farvoritSection(sidebar) 
    place.appendChild(sidebar)
}