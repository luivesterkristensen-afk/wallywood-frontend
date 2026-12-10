<<<<<<< HEAD
import { dyn } from "../view/dyn.js";
import { figures, forside } from "../view/forside.js";
=======
import { omos } from "../view/omos.js";
>>>>>>> 8f688aa917ac4c46d7a47b3618def209f3022375
import { plakaterSide } from "../view/plakater.js";
import { footer } from "../view/footer.js";


export const initRouter = () => {
    window.addEventListener("hashchange", handleRoute);
    handleRoute();
}

export const handleRoute = async () => {
    const hash = window.location.hash || "#/";
    const cleanHash = hash.replace(/^#\/?/, "");
    const segments = cleanHash.split("/").filter(Boolean);

    const dynSection = document.getElementById("dyn");
    const page = document.createElement("section");
    const heading = document.createElement("h1");
    page.appendChild(heading);
    dynSection.replaceChildren(page);

    if (segments.length === 0) {
        forside(dynSection)
        try {
            await figures(dynSection);
        } catch (error) {
            console.error("Kunne ikke hente posters til forsiden:", error);
            const errorMessage = document.createElement("p");
            errorMessage.textContent = "Posterne kunne ikke indlæses.";
            dynSection.appendChild(errorMessage);
        }
        return;
    }

    if (segments[0] === "plakater") {
        if (segments.length === 1) {
            await plakaterSide(dynSection)
            return;
        }

        if (segments.length === 2) {
            heading.textContent = "Plakatdetaljer";
            return;
        }
    }

    if (segments.length === 1 && segments[0] === "om-os") {
        omos(dynSection);
        return;
    }

    if (segments.length === 1 && segments[0] === "kontakt-os") {
        heading.textContent = "Kontakt os";
        return;
    }

    if (segments.length === 1 && segments[0] === "login") {
        heading.textContent = "Login";
        return;
    }

    heading.textContent = "Siden blev ikke fundet";
}
