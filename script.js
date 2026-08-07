let currentScreen = 1;

const totalScreens = 4;


// =================================
// NEXT SCREEN
// =================================

function nextScreen() {

    const current =
        document.getElementById(
            `screen${currentScreen}`
        );

    current.classList.remove("active");

    currentScreen++;

    const next =
        document.getElementById(
            `screen${currentScreen}`
        );

    setTimeout(() => {

        next.classList.add("active");

    }, 250);
}


// =================================
// FINAL LOVE SCREEN
// =================================

function showLoveScreen() {

    const kissScreen =
        document.getElementById("screen4");

    const loveScreen =
        document.getElementById("loveScreen");


    // Hide kiss screen

    kissScreen.classList.remove("active");


    // Wait for transition

    setTimeout(() => {

        loveScreen.classList.add("show");

        createHearts(25);

    }, 700);
}


// =================================
// FLOATING HEARTS
// =================================

function createHearts(amount) {

    for (let i = 0; i < amount; i++) {

        const heart =
            document.createElement("div");

        heart.textContent =
            Math.random() > .5
                ? "♥"
                : "♡";

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.color = "#e4a4c4";

        heart.style.fontSize =
            (12 + Math.random() * 20) + "px";

        heart.style.zIndex = "50";

        heart.style.pointerEvents = "none";

        heart.style.animation =
            `floatHeart ${4 + Math.random() * 4}s linear forwards`;

        document.body.appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 8500);
    }
}


// =================================
// HEART FLOAT ANIMATION
// =================================

const style =
    document.createElement("style");

style.textContent = `

@keyframes floatHeart {

    0% {
        transform:
            translateY(0)
            rotate(0deg);

        opacity: 0;
    }

    15% {
        opacity: .9;
    }

    100% {
        transform:
            translateY(-110vh)
            rotate(180deg);

        opacity: 0;
    }

}

`;

document.head.appendChild(style);