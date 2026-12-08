import { renderPosterList, renderPosterDetails } from "../view/posters.js";

export const initRouter = () => {
    window.addEventListener("hashchange", handleRoute);
    handleRoute();
}

export const handleRoute = async () => {
    const hash = window.location.hash || "#/";
    const cleanHash = hash.replace(/^#\/?/, "");
    const segments = cleanHash.split("/").filter(Boolean);

    const app = document.querySelector("#app");
    const page = document.createElement("section");
    const heading = document.createElement("h1");
    page.appendChild(heading);
    app.replaceChildren(page);

    if (segments.length === 0) {
        heading.textContent = "Forside";
        return;
    }

    if (segments[0] === "plakater") {
        if (segments.length === 1) {
            heading.textContent = "Plakater";
            await renderPosterList(page);
            return;
        }

        if (segments.length === 2) {
            heading.textContent = "Plakatdetaljer";
            await renderPosterDetails(page, segments[1], heading);
            return;
        }
    }

    if (segments.length === 1 && segments[0] === "om-os") {
        heading.textContent = "Om os";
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
