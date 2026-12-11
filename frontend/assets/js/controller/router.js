import { figures, forside } from "../view/forside.js";
import { farvoritSection } from "../view/favoritsection.js";
import { omos } from "../view/omos.js";
import { kontaktos } from "../view/kontaktos.js";
import { plakaterSide } from "../view/plakater.js";
import { plakatDetails } from "../view/plakater-detaljer.js";
import { fetchData } from "../model/fetch.js";
import { logIn } from "../view/logIn.js";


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
            await farvoritSection(dynSection)
            return;
        }

        if (segments.length === 2) {
            const poster = await fetchData(`http://localhost:4000/posters/${segments[1]}`);
            await plakatDetails(dynSection, poster);
            return;
        }
    }

    if (segments.length === 1 && segments[0] === "favoritter") {
        await farvoritSection(dynSection);
        return;
    }

    if (segments.length === 1 && segments[0] === "om-os") {
        omos(dynSection);
        return;
    }

    if (segments.length === 1 && segments[0] === "kontakt-os") {
        kontaktos(dynSection);
        return;
    }

    if (segments.length === 1 && segments[0] === "login") {
        logIn(dynSection)
        return;
    }

    heading.textContent = "Siden blev ikke fundet";
}
