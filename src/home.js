import { displayMenu } from "./menu.js";
export function displayHome() {
    const content = document.getElementById('content');
    content.replaceChildren();
    content.classList.remove("menuContent");

    const body = document.querySelector("body");
    body.classList.remove("beigeBackground");
    body.classList.remove("boardBackground");

    const nav = document.querySelector("nav");
    nav.classList.remove("beigeNav");
    nav.classList.remove("boardNav");

    const homebtn = document.querySelector(".home");
    const menubtn = document.querySelector(".menu");
    const aboutbtn = document.querySelector(".about");
    homebtn.classList.remove("menuButtons");
    menubtn.classList.remove("activePageMenu");
    menubtn.classList.remove("menuButtons");
    aboutbtn.classList.remove("menuButtons");
    homebtn.classList.remove("boardButtons");
    aboutbtn.classList.remove("boardButtons");
    menubtn.classList.remove("boardButtons");
    aboutbtn.classList.remove("activePageBoard");

    //CREATING
    const hero = document.createElement("div"); //first div
    const ticketDiv = document.createElement("div"); //second ddiv
    const ticket = document.createElement("div"); //third div inside of the second one
    const attendance = document.createElement("div"); //4rth inside thr 3rd
    //creating elements
    const goldies = document.createElement("p");
    const name = document.createElement("h1");
    const beige = document.createElement("p");
    const yellowButton = document.createElement("button");

    yellowButton.addEventListener("click", displayMenu)

    const ctah2 = document.createElement("h2");
    //inside attendance
    const minus = document.createElement("button");
    const number = document.createElement("p");
    const plus = document.createElement("button");

    const clock = document.createElement("p");
    const ctabutton = document.createElement("button");

    //elmadmoun taba3 kel we7de
    goldies.textContent = "A dining room in three acts";
    name.textContent = " Cecilia";
    beige.textContent = "Come for dinner, stay for the whole performance.";
    yellowButton.textContent = "Check our menu";
    ctah2.textContent = "Book now";
    minus.textContent = "-";
    number.textContent = "0";
    plus.textContent = "+";
    clock.textContent = "guests, tonight at 8pm. Doors open at 7:30";
    ctabutton.textContent = "Book tickets";

    //adding classes (and id)
    hero.id = "hero-section";
    ticketDiv.classList.add("ticket-div");
    goldies.classList.add("goldies");
    name.classList.add("the-name");
    name.classList.add("beige");
    beige.classList.add("beige");
    yellowButton.classList.add("yellow-button");
    ticket.classList.add("ticket");
    attendance.classList.add("attendance");
    minus.classList.add("crement");
    minus.classList.add("minus");
    plus.classList.add("crement");
    plus.classList.add("plus");
    number.classList.add("number");
    ctabutton.classList.add("book");
    clock.classList.add("lastP");

    //appending all the elements into the 2 divs , and the 2 divs into the content

    attendance.append(minus);
    attendance.append(number);
    attendance.append(plus);

    ticket.append(ctah2);
    ticket.append(attendance);
    ticket.append(clock);
    ticket.append(ctabutton);
    ticketDiv.append(ticket);

    hero.append(goldies);
    hero.append(name);
    hero.append(beige);
    hero.append(yellowButton);

    //making the ticket works
    let count = 0;

    minus.addEventListener("click", () => {
        if (count == 0) {
            return;
        } else {
            count--;
            number.textContent = count;
        }

    })

    plus.addEventListener("click", () => {
        if (count > 100) {
            return;
        } else {
            count++;
            number.textContent = count;
        }
    })

    ctabutton.addEventListener("click", () => {
        attendance.replaceChildren();
        ctabutton.remove();

        const congrats = document.createElement("p");

        congrats.textContent = "Congrats you just booked for " + count + "people";
        congrats.classList.add("congrats");
        attendance.append(congrats);
    })

    const homeActs = document.createElement("div");
    homeActs.classList.add("homeActs");

    const acts = [
        {
            act: "Act I",
            name: "To begin",
            p: "Bread from the saj, smoke, tahini and something raw.",
        },
        {
            act: "Act II",
            name: "The main event",
            p: "Slow lamb, charcoal fish and a very good chicken.",
        },
        {
            act: "Act III",
            name: "To close",
            p: "Orange blossom, pistachio and coffee",
        }
    ]

    function displayActs() {
        acts.forEach(act => {
            const actDiv = document.createElement("div");
            actDiv.classList.add("actDiv");

            const actAct = document.createElement("p");
            actAct.textContent = `${act.act}`;
            actAct.classList.add("actAct");

            const actName = document.createElement("h2");
            actName.textContent = `${act.name}`;
            actName.classList.add("actName");

            const actP = document.createElement("p");
            actP.textContent = `${act.p}`;
            actP.classList.add("actP");

            actDiv.append(actAct, actName, actP);
            homeActs.append(actDiv);
        })
    }
    displayActs();
    content.append(hero, ticketDiv, homeActs);
}