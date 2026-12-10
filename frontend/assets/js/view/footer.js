export function footer(place){

const foot = document.createElement("footer")

const firm = document.createElement("div")
const firmName = document.createElement("strong")
const addrress = document.createElement("p")

const info = document.createElement("div")
const cvr = document.createElement("p")
const mail = document.createElement("p")
const mobil = document.createElement("p")

const social = document.createElement("img")

firmName.textContent = "WALLYWOOD"
addrress.innerHTML = "Øster Uttrupvej 1<br>9000 Aalborg"

cvr.textContent = "CVR: 12345678"
mail.textContent = "MAIL: info@wallywood.dk"
mobil.textContent = "MOBIL: +45 9812 3456"

social.src = "./assets/img/Socialmedia.png"
social.alt = "Sociale medier"

firm.appendChild(firmName)
firm.appendChild(addrress)

info.appendChild(cvr)
info.appendChild(mail)
info.appendChild(mobil)

foot.appendChild(firm)
foot.appendChild(info)
foot.appendChild(social)

place.appendChild(foot)
}