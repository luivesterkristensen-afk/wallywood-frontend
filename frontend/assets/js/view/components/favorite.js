export function favorite(place){
    const button = document.createElement("button")

    button.type = "button"
    button.className = "btn-cart"
    button.innerHTML = `<img src="./img/heart.svg">`

    place.appendChild(button)
}