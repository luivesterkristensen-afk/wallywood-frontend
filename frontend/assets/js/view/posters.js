import { fetchData } from "../model/fetch.js";

const postersUrl = "http://localhost:4000/posters";

export async function renderPosterList(page) {
    try {
        const posters = await fetchData(postersUrl);
        const list = document.createElement("ul");

        for (const poster of posters) {
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = "#/plakater/" + poster.id;
            link.textContent = poster.name;
            item.appendChild(link);
            list.appendChild(item);
        }

        page.appendChild(list);
    } catch (error) {
        page.append("Plakaterne kunne ikke hentes.");
    }
}

export async function renderPosterDetails(page, id, heading) {
    if (!/^\d+$/.test(id)) {
        heading.textContent = "Plakaten blev ikke fundet";
        return;
    }

    try {
        const poster = await fetchData(postersUrl + "/" + id);

        if (!poster) {
            heading.textContent = "Plakaten blev ikke fundet";
            return;
        }

        heading.textContent = poster.name;
        const description = document.createElement("p");
        description.textContent = poster.description;
        page.appendChild(description);
    } catch (error) {
        page.append("Plakaten kunne ikke hentes.");
    }
}
