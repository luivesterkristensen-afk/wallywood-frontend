export function omos(place){

const titel = document.createElement("h1")
const div = document.createElement("div")
const tekstDiv = document.createElement("div")
const tekst1 = document.createElement("p")
const tekst2 = document.createElement("p")
const tekst3 = document.createElement("p")
const tekst4 = document.createElement("p")
const tekst5 = document.createElement("p")
const tekst6 = document.createElement("p")
const img = document.createElement("img")

titel.className = "side-titel"
titel.textContent = "Om os"
div.className = "om-os"
tekst1.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed scelerisque ac ipsum sed faucibus. Vivamus mollis sagittis hendrerit. Donec turpis erat, vestibulum non turpis sed, finibus congue velit. Pellentesque sagittis est eget nisi malesuada, a aliquet est imperdiet. Aenean dapibus finibus laoreet. Pellentesque suscipit hendrerit enim, non tempor erat sodales quis. Nullam sed enim eu elit posuere commodo ut în nisl. Aliquam egestas turpis vel odio consectetur auctor. Cras porttitor orci non scelerisque porttitor. Phasellus dictum ligula rutrum neque pharetra, faucibus molestie libero ultricies. Aenean risus risus, sollicitudin at rutrum vel, venenatis ac urna. Phasellus a pulvinar massa."
tekst2.textContent = "Phasellus faucibus libero eu malesuada tristique. Donec tristique lacus in ipsum sollicitudin viverra. Sed porttitor sit amet felis accumsan egestas. Fusce quis commodo urna, non feugiat odio. Nam in tempus magna. Quisque eu neque sed lacus egestas pulvinar eget in lacus. Quisque sit amet sem efficitur sapien bibendum mollis. Quisque in eros sit amet justo scelerisque rutrum."
tekst3.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed scelerisque ac ipsum sed faucibus. Vivamus mollis sagittis hendrerit. Donec turpis erat, vestibulum non turpis sed, finibus congue velit. Pellentesque sagittis est eget nisi malesuada, a aliquet est imperdiet. Aenean dapibus finibus laoreet. Pellentesque suscipit hendrerit enim, non tempor erat sodales quis. Nullam sed enim eu elit posuere commodo ut în nisl."
tekst4.textContent = tekst1.textContent
tekst5.textContent = tekst2.textContent
tekst6.textContent = tekst3.textContent
img.src = "img/OmOs.png"
img.alt = "Stjerne med lyspærer"

tekstDiv.appendChild(tekst1)
tekstDiv.appendChild(tekst2)
tekstDiv.appendChild(tekst3)
tekstDiv.appendChild(tekst4)
tekstDiv.appendChild(tekst5)
tekstDiv.appendChild(tekst6)

div.appendChild(tekstDiv)
div.appendChild(img)

place.appendChild(titel)
place.appendChild(div)
}