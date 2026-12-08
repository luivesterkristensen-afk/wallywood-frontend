
<<<<<<< HEAD
export function navigationbar(place){

const navbar = document.createElement("nav")
const div = document.createElement("div")
const logo = document.createElement("img")
const forside = document.createElement("a")
const plakater = document.createElement("a")
const omOs = document.createElement("a")
const kontaktOs = document.createElement("a")
const logIn = document.createElement("a")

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

div.appendChild(forside)
div.appendChild(plakater)
div.appendChild(omOs)
div.appendChild(kontaktOs)
div.appendChild(logIn)

navbar.appendChild(div)
navbar.appendChild(logo)
place.appendChild(navbar)
}
=======

>>>>>>> a02ea16c40e712bd66b5f7c07fe32573f841e0f0
