// =====================================
// HERO TYPING EFFECT
// =====================================

const typingElement =
    document.getElementById("typingText");

const heroMessages = [

    "HBD RITHIKAAA ",

    "A SMALL SURPRISE FOR YOU ...",

    "WISH YOU MANY MORE HAPPY RETURNS OF THE DAY",

    "HAPPY BDAY DIII ♡"

];

let heroMessageIndex = 0;

let heroCharacterIndex = 0;

let deletingHeroText = false;


function heroTyping() {

    const message =
        heroMessages[heroMessageIndex];


    if (!deletingHeroText) {

        typingElement.textContent =
            message.substring(
                0,
                heroCharacterIndex + 1
            );

        heroCharacterIndex++;


        if (
            heroCharacterIndex ===
            message.length
        ) {

            deletingHeroText =
                true;

            setTimeout(
                heroTyping,
                1700
            );

            return;

        }

    }

    else {

        typingElement.textContent =
            message.substring(
                0,
                heroCharacterIndex - 1
            );

        heroCharacterIndex--;


        if (
            heroCharacterIndex ===
            0
        ) {

            deletingHeroText =
                false;

            heroMessageIndex =
                (
                    heroMessageIndex + 1
                )
                %
                heroMessages.length;

        }

    }


    setTimeout(
        heroTyping,
        deletingHeroText
            ? 35
            : 65
    );

}


heroTyping();



// =====================================
// COUNTDOWN
// =====================================

const birthday =
    new Date(
        "September 3, 2026 00:00:00"
    ).getTime();


function updateCountdown() {

    const now =
        Date.now();


    const difference =
        birthday - now;


    if (
        difference <= 0
    ) {

        document.getElementById(
            "days"
        ).textContent =
            "00";

        document.getElementById(
            "hours"
        ).textContent =
            "00";

        document.getElementById(
            "minutes"
        ).textContent =
            "00";

        document.getElementById(
            "seconds"
        ).textContent =
            "00";

        return;

    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                difference /
                (1000 * 60 * 60)
            ) % 24
        );


    const minutes =
        Math.floor(
            (
                difference /
                (1000 * 60)
            ) % 60
        );


    const seconds =
        Math.floor(
            (
                difference /
                1000
            ) % 60
        );


    document.getElementById(
        "days"
    ).textContent =
        String(days).padStart(
            2,
            "0"
        );


    document.getElementById(
        "hours"
    ).textContent =
        String(hours).padStart(
            2,
            "0"
        );


    document.getElementById(
        "minutes"
    ).textContent =
        String(minutes).padStart(
            2,
            "0"
        );


    document.getElementById(
        "seconds"
    ).textContent =
        String(seconds).padStart(
            2,
            "0"
        );

}


updateCountdown();

setInterval(
    updateCountdown,
    1000
);



// =====================================
// ENTER BUTTON
// =====================================

document
.getElementById("enterButton")
.addEventListener(
    "click",
    function() {

        document
        .getElementById("countdownSection")
        .scrollIntoView({
            behavior: "smooth"
        });

        createHearts(18);

    }
);



// =====================================
// MUSIC
// =====================================

const music =
    document.getElementById("music");

const musicButton =
    document.getElementById("musicButton");

const musicText =
    document.getElementById("musicText");

let musicPlaying =
    false;


musicButton.addEventListener(
    "click",
    async function() {

        if (!musicPlaying) {

            try {

                await music.play();

                musicPlaying =
                    true;

                musicText.textContent =
                    "Pause music";

            }

            catch (error) {

                alert(
                    "Please add birthday.mp3 inside the music folder."
                );

            }

        }

        else {

            music.pause();

            musicPlaying =
                false;

            musicText.textContent =
                "Play music";

        }

    }
);



// =====================================
// LETTER
// =====================================

const letterText =

`Rithika ♡ ,

Some people enter our lives quietly and somehow become part of the best memories.

Thank you for sharing moments with mehhh!, the silly fights, the little things and all the memories that became special without even trying.

I hope your birthday is the beginning of a beautiful year for you , and you get everything you have been wishing for.

And most importantly, I hope you never stop being the amazing person you are , And this bond never ends!!!

Happy Birthday, lovelyyyy.

Keep smiling Always.`;


const letterElement =
    document.getElementById(
        "typedLetter"
    );


let letterStarted =
    false;

let letterIndex =
    0;


const letterObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                function(entry) {

                    if (
                        entry.isIntersecting &&
                        !letterStarted
                    ) {

                        letterStarted =
                            true;

                        typeLetter();

                    }

                }
            );

        },
        {
            threshold: .3
        }
    );


letterObserver.observe(
    letterElement
);


function typeLetter() {

    if (
        letterIndex <
        letterText.length
    ) {

        const character =
            letterText[
                letterIndex
            ];


        if (
            character === "\n"
        ) {

            letterElement.innerHTML +=
                "<br>";

        }

        else {

            letterElement.innerHTML +=
                character;

        }


        letterIndex++;


        setTimeout(
            typeLetter,
            28
        );

    }

}



// =====================================
// FINAL BUTTON
// =====================================

document
.getElementById("finalButton")
.addEventListener(
    "click",
    function() {

        document
        .getElementById("finalSection")
        .scrollIntoView({
            behavior: "smooth"
        });

        createHearts(25);

    }
);



// =====================================
// CELEBRATE
// =====================================

document
.getElementById("celebrateButton")
.addEventListener(
    "click",
    function() {

        document
        .getElementById("surprise")
        .style.display =
            "flex";

        createHearts(50);

        createConfetti();

    }
);



// =====================================
// CLOSE SURPRISE
// =====================================

document
.getElementById("closeSurprise")
.addEventListener(
    "click",
    function() {

        document
        .getElementById("surprise")
        .style.display =
            "none";

    }
);



// =====================================
// FLOATING HEARTS
// =====================================

function createHearts(number) {

    const container =
        document.getElementById(
            "hearts"
        );


    const symbols = [
        "♡",
        "♥",
        "✦",
        "✧"
    ];


    for (
        let i = 0;
        i < number;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.className =
            "heart";


        heart.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        heart.style.left =
            Math.random() *
            100 +
            "%";


        heart.style.fontSize =
            12 +
            Math.random() *
            25 +
            "px";


        heart.style.color =
            Math.random() > .5
                ? "#ff79ae"
                : "#d1c0ff";


        heart.style.animationDuration =
            4 +
            Math.random() *
            5 +
            "s";


        heart.style.animationDelay =
            Math.random() *
            2 +
            "s";


        container.appendChild(
            heart
        );


        setTimeout(
            function() {

                heart.remove();

            },
            10000
        );

    }

}



// =====================================
// RANDOM HEARTS
// =====================================

setInterval(
    function() {

        createHearts(1);

    },
    1800
);



// =====================================
// CURSOR GLOW
// =====================================

const cursorGlow =
    document.getElementById(
        "cursorGlow"
    );


document.addEventListener(
    "mousemove",
    function(event) {

        cursorGlow.style.left =
            event.clientX +
            "px";


        cursorGlow.style.top =
            event.clientY +
            "px";

    }
);



// =====================================
// SCROLL REVEAL
// =====================================

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                function(entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold:
                0.12
        }
    );


revealElements.forEach(
    function(element) {

        element.style.opacity =
            "0";

        element.style.transform =
            "translateY(40px)";

        element.style.transition =
            "opacity .9s ease, transform .9s ease";

        revealObserver.observe(
            element
        );

    }
);



// =====================================
// VIDEO AUTO PLAY
// =====================================

const videos =
    document.querySelectorAll(
        "video"
    );


const videoObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                function(entry) {

                    const video =
                        entry.target;


                    if (
                        entry.isIntersecting
                    ) {

                        video
                        .play()
                        .catch(
                            () => {}
                        );

                    }

                    else {

                        video.pause();

                    }

                }
            );

        },
        {
            threshold:
                0.65
        }
    );


videos.forEach(
    function(video) {

        videoObserver.observe(
            video
        );

    }
);



// =====================================
// CONFETTI
// =====================================

function createConfetti() {

    const items = [
        "🎉",
        "✨",
        "💗",
        "🎈",
        "♡"
    ];


    for (
        let i = 0;
        i < 60;
        i++
    ) {

        const item =
            document.createElement(
                "div"
            );


        item.textContent =
            items[
                Math.floor(
                    Math.random() *
                    items.length
                )
            ];


        item.style.position =
            "fixed";


        item.style.left =
            Math.random() *
            100 +
            "%";


        item.style.top =
            "-40px";


        item.style.fontSize =
            15 +
            Math.random() *
            25 +
            "px";


        item.style.zIndex =
            "300";


        document.body.appendChild(
            item
        );


        const animation =
            item.animate(
                [
                    {
                        transform:
                            "translateY(0) rotate(0deg)",

                        opacity:
                            1
                    },

                    {
                        transform:
                            "translateY(110vh) rotate(720deg)",

                        opacity:
                            0
                    }
                ],
                {
                    duration:
                        2500 +
                        Math.random() *
                        3000,

                    easing:
                        "linear"
                }
            );


        animation.onfinish =
            function() {

                item.remove();

            };

    }

}