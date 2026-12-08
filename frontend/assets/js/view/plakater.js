export function plakaterSide(place){
    place.innerHTML = ""
    const plakater = document.createElement("section")
    plakater.id = "plakater"
    plakater.innerHTML = `<h1>INDSÆT GENRE VARIABEL</h1><div></div>`
    
    // filterGenre()

    place.appendChild(plakater)
}
