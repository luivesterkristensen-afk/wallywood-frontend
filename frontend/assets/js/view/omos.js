export function omos(place){

const div = document.createElement("div")
const tekstDiv = document.createElement("div")
const tekst1 = document.createElement("p")
const tekst2 = document.createElement("p")
const tekst3 = document.createElement("p")
const img = document.createElement("img")

div.className = "om-os"
tekst1.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed scelerisque ac ipsum sed faucibus."
tekst2.textContent = "Phasellus faucibus libero eu malesuada tristique. Donec tristique lacus in ipsum sollicitudin viverra."
tekst3.textContent = "Quisque eu neque sed lacus egestas pulvinar eget in lacus. Quisque sit amet sem efficitur sapien."
img.src = "img/OmOs.png"
img.alt = "Stjerne med lyspærer"

tekstDiv.appendChild(tekst1)
tekstDiv.appendChild(tekst2)
tekstDiv.appendChild(tekst3)

div.appendChild(tekstDiv)
div.appendChild(img)

place.appendChild(div)
}