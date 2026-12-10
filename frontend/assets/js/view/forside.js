import { fetchData } from "../model/fetch.js";
import { addToCart } from "./components/addtilkurv.js";

export function forside(app){
    const div = document.createElement("div");
    const image = document.createElement("img");
    const overskrift = document.createElement("h1");

    div.className = "forside";
    image.src = "./img/Curtains.png";
    image.alt = "";
    overskrift.textContent = "Fire tilfældige...";

    div.appendChild(image);
    div.appendChild(overskrift);
    app.appendChild(div);
}

export async function figures(app){
    const ids = [1468, 1465, 1478, 1487];
    const allPosters = await fetchData("http://localhost:4000/posters");
    const posters = ids
        .map(id => allPosters.find(poster => poster.id === id))
        .filter(poster => poster !== undefined);
    const div = document.createElement("div");

    div.className = "plakater-grid";

    posters.forEach(poster => {
        const figur = document.createElement("figure");
        const figurimg = document.createElement("img");
        const figurtext = document.createElement("p");
        const figurOverskrift = document.createElement("h2");
        const figurGenreText = document.createElement("p");
        const figurLæsKnap = document.createElement("button");
        const figurLikeKnap = document.createElement("button");
        const likeIcon = document.createElement("img");

        figurimg.src = poster.image;
        figurimg.alt = poster.name;
        figurOverskrift.textContent = poster.name;
       figurtext.innerHTML = poster.description;
        figurGenreText.textContent = poster.genres
            .map(({ genre }) => genre.title)
            .join(", ");
figurLæsKnap.textContent = "Læs mere";
        likeIcon.src = "./img/Vector.svg";
        likeIcon.alt = "";
        figurLikeKnap.appendChild(likeIcon);

        figur.appendChild(figurimg);
        figur.appendChild(figurOverskrift);
        figur.appendChild(figurtext);
        figur.appendChild(figurGenreText);
        figur.appendChild(figurLæsKnap);
        figur.appendChild(figurLikeKnap);
        div.appendChild(figur);
    });

    app.appendChild(div);
}