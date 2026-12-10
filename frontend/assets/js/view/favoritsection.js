
import { fetchData } from "../model/fetch.js";

export async function farvoritSection(app) {
    const section = document.createElement("section");
    const overskrift = document.createElement("h2");

    overskrift.textContent = "Favoritter";
    section.appendChild(overskrift);

    const ids = [1468, 1465, 1478, 1487];
    const allPosters = await fetchData("http://localhost:4000/posters");
    const posters = ids
        .map(id => allPosters.find(poster => poster.id === id))
        .filter(poster => poster !== undefined);

    posters.forEach(poster => {
        const posterLink = document.createElement("a");
        posterLink.href = `#/plakater/${poster.id}`;
        posterLink.textContent = poster.name;
        section.appendChild(posterLink);
    });

    app.appendChild(section);
}