export function displayAbout() {
    const content = document.getElementById('content');
    content.replaceChildren();
    content.classList.add("menuContent");

    const body = document.querySelector("body");


    const nav = document.querySelector("nav");

    body.classList.remove("beigeBackground");
    nav.classList.remove("beigeNav");

    const homebtn = document.querySelector(".home");
    const menubtn = document.querySelector(".menu");
    const aboutbtn = document.querySelector(".about");

    aboutbtn.classList.add("activePageBoard");
    homebtn.classList.remove("menuButtons");
    menubtn.classList.remove("activePageMenu");
    menubtn.classList.remove("menuButtons");
    aboutbtn.classList.remove("menuButtons");

    const abouth1 = document.createElement("h1");
    abouth1.textContent = "A kitchen that takes its bow.";
    abouth1.classList.add("abouth1");

    const aboutP1 = document.createElement("p");
    aboutP1.textContent = "Cecilia is a restaurant built like a theatre. The kitchen is the stage, the dining room is the house, and every evening runs to a script: three acts, one intermission and no rushed endings.";
    aboutP1.classList.add("aboutP");

    const aboutP2 = document.createElement("p");
    aboutP2.textContent = "We cook Lebanese food with a French sense of timing. Dishes arrive when the last one is finished, and the lights stay low enough to make dinner feel like an occasion.";
    aboutP2.classList.add("aboutP");

    const picture = document.createElement("div");
    picture.classList.add("picture");

    content.append(abouth1, aboutP1, aboutP2, picture);


    const info = [
        {
            title: "Hours",
            lines: ["Tuesday to Sunday", "Doors 7:30pm, curtain 8pm"],
        },
        {
            title: "Address",
            lines: ["9 Rue des Pins, Achrafieh", "Beirut, Lebanon"],
        },
        {
            title: "Reservations",
            lines: ["Call +961 1 000 000 or book tickets on the home page."],
        },
    ];

    function displayInfo() {
        const wrapper = document.createElement("section");
        wrapper.classList.add("info");

        info.forEach(block => {
            const col = document.createElement("div");
            col.classList.add("info-col");

            const heading = document.createElement("h3");
            heading.textContent = block.title;
            heading.classList.add("info-title");

            const text = document.createElement("p");
            text.classList.add("info-text");

            block.lines.forEach((line, i) => {
                if (i > 0) text.append(document.createElement("br"));
                text.append(line);
            });

            col.append(heading, text);
            wrapper.append(col);
        });

        content.append(wrapper);
    }
    displayInfo();
}