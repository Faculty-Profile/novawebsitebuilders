// =====================================================
// NOVA PRICING JAVASCRIPT
// =====================================================


// =====================================================
// STAR FIELD
// =====================================================

const canvas =
    document.getElementById("starCanvas");

const ctx =
    canvas.getContext("2d");


let stars = [];

let mouseX = 0;
let mouseY = 0;

let targetX = 0;
let targetY = 0;



// =====================================================
// RESIZE
// =====================================================

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

    createStars();
}


window.addEventListener(
    "resize",
    resizeCanvas
);



// =====================================================
// CREATE STARS
// =====================================================

function createStars() {

    stars = [];


    const amount =
        Math.min(
            220,
            Math.floor(
                (
                    window.innerWidth *
                    window.innerHeight
                ) / 7000
            )
        );


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        stars.push({

            x:
                Math.random() *
                canvas.width,

            y:
                Math.random() *
                canvas.height,

            size:
                Math.random() *
                1.4 +
                .2,

            speed:
                Math.random() *
                .3 +
                .03,

            opacity:
                Math.random() *
                .7 +
                .15,

            depth:
                Math.random(),

            phase:
                Math.random() *
                Math.PI *
                2

        });

    }

}



// =====================================================
// MOUSE MOVEMENT
// =====================================================

window.addEventListener(
    "mousemove",
    event => {

        targetX =
            event.clientX;

        targetY =
            event.clientY;

    }
);



// =====================================================
// ANIMATE STARS
// =====================================================

function animateStars(time) {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    mouseX +=
        (
            targetX -
            mouseX
        ) * .025;


    mouseY +=
        (
            targetY -
            mouseY
        ) * .025;


    stars.forEach(
        star => {


            const twinkle =
                Math.sin(
                    time * .001 +
                    star.phase
                );


            const alpha =
                star.opacity *
                (
                    .65 +
                    twinkle * .25
                );


            const parallaxX =
                (
                    mouseX -
                    canvas.width / 2
                ) *
                star.depth *
                .008;


            const parallaxY =
                (
                    mouseY -
                    canvas.height / 2
                ) *
                star.depth *
                .008;


            let x =
                star.x +
                parallaxX;


            let y =
                star.y +
                parallaxY;


            y -= star.speed;


            if (y < -5) {

                y =
                    canvas.height + 5;

            }


            ctx.beginPath();


            ctx.arc(
                x,
                y,
                star.size,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `rgba(
                    255,
                    255,
                    255,
                    ${alpha}
                )`;


            ctx.fill();

        }
    );


    requestAnimationFrame(
        animateStars
    );

}


resizeCanvas();

requestAnimationFrame(
    animateStars
);



// =====================================================
// HEADER
// =====================================================

const header =
    document.querySelector(
        ".pricing-header"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 50
        ) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }
);



// =====================================================
// PRICE CARD REVEAL
// =====================================================

const cards =
    document.querySelectorAll(
        ".price-card"
    );


const cardObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            entry.target.classList.contains(
                                "featured"
                            )
                            ? "translateY(-15px)"
                            : "translateY(0)";

                        cardObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: .15
        }
    );



cards.forEach(
    card => {

        card.style.opacity =
            "0";

        card.style.transform =
            "translateY(35px)";

        card.style.transition +=
            ", opacity .8s ease";

        cardObserver.observe(
            card
        );

    }
);



// =====================================================
// VIDEO AUTOPLAY
// =====================================================

const video =
    document.querySelector(
        ".space-background video"
    );


if (video) {

    video.play().catch(
        () => {}
    );

}



// =====================================================
// REDUCED MOTION
// =====================================================

const reduceMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (
    reduceMotion.matches
) {

    document.documentElement.style
        .scrollBehavior =
        "auto";

}