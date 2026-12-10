import { omos } from "../view/omos.js";
import { plakaterSide } from "../view/plakater.js";
import { footer } from "../view/footer.js";
import { kontaktos } from "../view/kontaktos.js";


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
        kontaktos(dynSection);
        return;
    }

    if (segments.length === 1 && segments[0] === "login") {
        heading.textContent = "Login";
        return;
    }

    heading.textContent = "Siden blev ikke fundet";
}
