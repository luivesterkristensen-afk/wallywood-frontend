
export function navigationbar(place){

const navbar = document.createElement("nav")
const div = document.createElement("div")
const logo = document.createElement("img")
const forside = document.createElement("a")
const plakater = document.createElement("a")
const omOs = document.createElement("a")
const kontaktOs = document.createElement("a")
const logIn = document.createElement("a")
const favoritter = document.createElement("a")
const kurvknap = document.createElement("img")

logo.src = "./img/WALLYWOOD.svg"
forside.href = "#/"
forside.textContent = "Forside"
plakater.href = "#/plakater"
plakater.textContent = "Plakater"
omOs.href = "#/om-os"
omOs.textContent = "Om os"
kontaktOs.href = "#/kontakt-os"
kontaktOs.textContent = "Kontakt os"
logIn.href = "#/login"
logIn.textContent = "Login"
favoritter.href = "#/favoritter"
favoritter.textContent = "Favoritter"
kurvknap.src = "./img/Cart.svg"



div.appendChild(forside)
div.appendChild(plakater)
div.appendChild(omOs)
div.appendChild(kontaktOs)
div.appendChild(logIn)
div.appendChild(favoritter)


navbar.appendChild(div)
navbar.appendChild(logo)
navbar.appendChild(kurvknap)
place.appendChild(navbar)
}
