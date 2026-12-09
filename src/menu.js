export function displayMenu() {
    const content = document.getElementById('content');
    content.replaceChildren();
    content.classList.add("menuContent");

    const body = document.querySelector("body");
    body.classList.add("beigeBackground");
    body.classList.remove("boardBackground");

    const nav = document.querySelector("nav");
    nav.classList.add("beigeNav");
    nav.classList.remove("boardNav");

    const homebtn = document.querySelector(".home");
    const menubtn = document.querySelector(".menu");
    const aboutbtn = document.querySelector(".about");
    homebtn.classList.add("menuButtons");
    menubtn.classList.add("activePageMenu");
    menubtn.classList.add("menuButtons");
    aboutbtn.classList.add("menuButtons");

    homebtn.classList.remove("boardButtons");
    aboutbtn.classList.remove("boardButtons");
    menubtn.classList.remove("boardButtons");
    aboutbtn.classList.remove("activePageBoard");

    const italicOne = document.createElement("p");
    italicOne.textContent = "Cecilia presents";
    italicOne.classList.add("italic");

    const hOne = document.createElement("h1");
    hOne.textContent = "The program";
    hOne.classList.add("hOne");


    const intro = document.createElement("p");
    intro.textContent = "Three acts and an intermission. Order across the evening, or take the full performance for $85."
    intro.classList.add("intro");

    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menuDiv");
    content.append(italicOne, hOne, intro, menuDiv);

    const menu = [
        {
            title: "ACT I",
            subtitle: "To begin",
            items: [
                { name: "Saj bread and olive oil", description: "Blistered at the table with thyme salt.", price: 6 },
                { name: "Hummus beiruti", description: " Warm chickpeas, lemon and a lot of olive oil.", price: 9 },
                { name: "Burnt aubergine", description: " Smoked over coals, with tahini, mint and pomegranate.", price: 11 },
                { name: "Sea bream crudo", description: "Lime, green chili and fennel. ", price: 18 },
            ]

        },
        {
            title: "ACT II",
            subtitle: "The main event",
            items: [
                { name: "Lamb shoulder", description: "Eight hours slow, with freekeh and pickled onion. ", price: 34 },
                { name: "Whole sea bass", description: " Grilled over charcoal, with lemon, herbs and tomato salad.", price: 36 },
                { name: "Charcoal chicken", description: "Brined for a day, with toum and burnt lemon. ", price: 26 },
                { name: "Mushroom kibbeh", description: "Crisp bulgur, wild mushrooms, walnut and pine nut. ", price: 24 },
            ]

        },
        {
            title: "ACT III",
            subtitle: "To close",
            items: [
                { name: "Knefeh", description: " Warm sweet cheese, crisp semolina and orange blossom syrup.", price: 10 },
                { name: "Ashta and honey", description: "Clotted cream, honey and crushed pistachio.", price: 9 },
                { name: "Chocolate and tahini", description: "Dark, salted and not too sweet. ", price: 10 },
                { name: "Arabic coffee", description: "The way an evening should end. ", price: 4 },
            ]

        },
    ];

    (function () {
        menu.forEach(element => {
            const hDiv = document.createElement("div");
            hDiv.classList.add("hDiv");
            menuDiv.append(hDiv);
            const title = document.createElement("h2");
            title.textContent = `${element.title}`;
            title.classList.add("title");
            hDiv.append(title);

            const subtitle = document.createElement("p");
            subtitle.textContent = `${element.subtitle}`;
            subtitle.classList.add("subtitle");
            hDiv.append(subtitle);

            const itemss = document.createElement("div");
            itemss.classList.add("itemss");

            element.items.forEach(item => {
                const itemDiv = document.createElement("div");
                itemDiv.classList.add("itemDiv");
                menuDiv.append(itemDiv);

                const row = document.createElement("div");
                row.classList.add("item-row");

                const leader = document.createElement("span");
                leader.classList.add("leader");
                leader.setAttribute("aria-hidden", "true");

                const name = document.createElement("p");
                name.textContent = `${item.name}`;
                name.classList.add("dish-name");

                const price = document.createElement("p");
                price.textContent = `${item.price}`;
                price.classList.add("price");

                const description = document.createElement("p");
                description.textContent = `${item.description}`;
                description.classList.add("description");



                row.append(name, leader, price);
                itemDiv.append(row, description);
            })

        });
    })();


}