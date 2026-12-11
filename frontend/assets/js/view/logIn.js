export function logIn(app) {
    const overskrift = document.createElement("h1")
    const div = document.createElement("div")
    const emailInput = document.createElement("input")
    const emailLable = document.createElement("lable")
    const passwordInput = document.createElement("input")
    const paswordLable = document.createElement("lable")
    const loginKnap = document.createElement("button")
    const annuller = document.createElement("button")
    const glæmtKode = document.createElement("a")
    const opret = document.createElement("a") 
    
    overskrift.innerText = "Login"
    emailLable.innerText = "Din email"
    paswordLable.innerText = "Din adgangskode"

    loginKnap.innerText = "Login"
    annuller.innerText = "Annuller"
    glæmtKode.innerText = "Glemt adgangskode?"
    opret.innerText = "Opret profil"

     div.id = "login-form"
    overskrift.id = "login-overskrift"
    emailLable.id = "email-label"
    emailInput.id = "email"
    paswordLable.id = "password-label"
    passwordInput.id = "password"
    loginKnap.id = "login-knap"
    annuller.id = "annuller-knap"
    glæmtKode.id = "glemt-kode"
    opret.id = "opret-profil"

    // Så label hører til sit inputfelt, og adgangskoden skjules
    emailLable.htmlFor = "email"
    paswordLable.htmlFor = "password"
    emailInput.type = "email"
    passwordInput.type = "password"
    emailInput.placeholder = "Indtast din email"
    passwordInput.placeholder = "Indtast din adgangskode"

    div.appendChild(emailLable)
    div.appendChild(emailInput)
    div.appendChild(paswordLable)
    div.appendChild(passwordInput)
    div.appendChild(loginKnap)
    div.appendChild(annuller)

    app.appendChild(overskrift)
    app.appendChild(div)
    app.appendChild(glæmtKode)
    app.appendChild(opret)
}