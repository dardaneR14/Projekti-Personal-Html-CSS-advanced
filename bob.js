
// =========================================
// BOB'S RANDOM FACTS
// =========================================

const facts = [
    "The studio has over 300 characters!",
    "Zane is Melanie's favourite OC.",
    "Lux eats everyone's food.",
    "There are over 24 original lores.",
    "Bob is holding a strawberry. Important information.",
    "Some stories have their own art styles.",
    "Melanie has probably forgotten another character's name.",
    "Melanie Really hasn't come to work in a while.",
    "Scriptori is responsible for writing all the devastating lore.",
    "There are only 4 endgame ships."
];

// =========================================
// FIND BOB
// =========================================

const bobButton = document.getElementById("bobButton");
const bobFact = document.getElementById("bobFact");

let previousFact = -1;

// =========================================
// CLICK EVENT
// =========================================

if (bobButton && bobFact) {

    bobButton.addEventListener("click", function () {

        let randomFact;

        do {
            randomFact = Math.floor(Math.random() * facts.length);
        } while (
            randomFact === previousFact &&
            facts.length > 1
        );

        previousFact = randomFact;

        bobFact.textContent = facts[randomFact];

        bobFact.classList.add("show");

    });

}
