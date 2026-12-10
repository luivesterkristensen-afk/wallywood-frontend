export function kontaktos(place){

const form = document.createElement("form")

const navnLabel = document.createElement("label")
const navnInput = document.createElement("input")
const emailLabel = document.createElement("label")
const emailInput = document.createElement("input")
const beskedLabel = document.createElement("label")
const beskedInput = document.createElement("textarea")

const knapDiv = document.createElement("div")
const sendKnap = document.createElement("button")
const annullerKnap = document.createElement("button")

form.className = "kontakt-os"

navnLabel.textContent = "Dit navn: *"
navnInput.placeholder = "Indtast dit navn"
navnInput.type = "text"

emailLabel.textContent = "Din email: *"
emailInput.placeholder = "Indtast din email"
emailInput.type = "email"

beskedLabel.textContent = "Din besked: *"
beskedInput.placeholder = "Indtast en besked"

sendKnap.textContent = "Send"
sendKnap.type = "submit"
annullerKnap.textContent = "Annuller"
annullerKnap.type = "reset"

knapDiv.appendChild(sendKnap)
knapDiv.appendChild(annullerKnap)

form.appendChild(navnLabel)
form.appendChild(navnInput)
form.appendChild(emailLabel)
form.appendChild(emailInput)
form.appendChild(beskedLabel)
form.appendChild(beskedInput)
form.appendChild(knapDiv)

place.appendChild(form)
}