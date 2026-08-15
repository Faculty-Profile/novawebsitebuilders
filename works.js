// =====================================================
// NOVA WORKS JAVASCRIPT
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
// CANVAS RESIZE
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
            240,
            Math.floor(
                (
                    window.innerWidth *
                    window.innerHeight
                ) / 6500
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
                1.5 +
                .2,

            speed:
                Math.random() *
                .35 +
                .04,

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
// MOUSE
// =====================================================

window.addEventListener(
    "mousemove",
    (event) => {

        targetX =
            event.clientX;

        targetY =
            event.clientY;

    }
);



// =====================================================
// DRAW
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


            y -=
                star.speed;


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
// HEADER SCROLL
// =====================================================

const header =
    document.querySelector(
        ".works-header"
    );


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {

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
// PROJECT REVEAL
// =====================================================

const projectImages =
    document.querySelectorAll(
        ".project-image"
    );


const projectInfo =
    document.querySelectorAll(
        ".project-info"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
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



projectImages.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


projectInfo.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);



// =====================================================
// PROJECT IMAGE PARALLAX
// =====================================================

document
    .querySelectorAll(
        ".project-image"
    )
    .forEach(
        card => {


            card.addEventListener(
                "mousemove",
                event => {


                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        (
                            event.clientX -
                            rect.left
                        ) /
                        rect.width;


                    const y =
                        (
                            event.clientY -
                            rect.top
                        ) /
                        rect.height;


                    const moveX =
                        (x - .5) * 10;


                    const moveY =
                        (y - .5) * 10;


                    const image =
                        card.querySelector(
                            "img"
                        );


                    if (image) {

                        image.style.transform =
                            `
                            scale(1.05)
                            translate(
                                ${moveX}px,
                                ${moveY}px
                            )
                            `;

                    }

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    const image =
                        card.querySelector(
                            "img"
                        );


                    if (image) {

                        image.style.transform =
                            "scale(1)";

                    }

                }
            );

        }
    );



// =====================================================
// MOBILE VIDEO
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


if (reduceMotion.matches) {

    document.documentElement.style
        .scrollBehavior = "auto";

}