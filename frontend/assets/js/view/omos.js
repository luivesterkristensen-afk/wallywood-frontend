export function omos(place){

const section = document.createElement("section")
const overskrift = document.createElement("h1")
const indhold = document.createElement("div")
const tekst = document.createElement("div")
const billede = document.createElement("img")

overskrift.textContent = "Om os"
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

place.appendChild(overskrift)
place.appendChild(div)
}