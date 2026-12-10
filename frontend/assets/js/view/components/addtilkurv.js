export const addToCart = (place) => {

const button = document.createElement("button")

button.type = "button"
button.className = "btn-cart"
button.textContent = "Læg i kurv"

place.appendChild(button)
}

