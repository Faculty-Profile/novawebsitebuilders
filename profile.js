// =====================================================
// NOVA PROFILE JAVASCRIPT
// =====================================================


// =====================================================
// STAR CANVAS
// =====================================================

const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

let stars = [];

let mouseX = 0;
let mouseY = 0;

let targetMouseX = 0;
let targetMouseY = 0;



// =====================================================
// RESIZE
// =====================================================

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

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
                (window.innerWidth *
                window.innerHeight) /
                7000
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
                1.7 +
                0.2,

            speed:
                Math.random() *
                0.35 +
                0.05,

            opacity:
                Math.random() *
                0.8 +
                0.2,

            twinkle:
                Math.random() *
                Math.PI *
                2,

            depth:
                Math.random() *
                1

        });

    }

}



// =====================================================
// MOUSE
// =====================================================

window.addEventListener(
    "mousemove",
    (event) => {

        targetMouseX =
            event.clientX;

        targetMouseY =
            event.clientY;

    }
);



// =====================================================
// DRAW STARS
// =====================================================

function drawStars(time) {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    mouseX +=
        (targetMouseX - mouseX)
        * 0.025;

    mouseY +=
        (targetMouseY - mouseY)
        * 0.025;



    stars.forEach(
        (star) => {


            const twinkle =
                Math.sin(
                    time * 0.001 +
                    star.twinkle
                );


            const opacity =
                star.opacity *
                (0.65 +
                twinkle * 0.25);



            const parallaxX =
                (mouseX -
                canvas.width / 2)
                *
                star.depth
                *
                0.012;


            const parallaxY =
                (mouseY -
                canvas.height / 2)
                *
                star.depth
                *
                0.012;



            let x =
                star.x +
                parallaxX;


            let y =
                star.y +
                parallaxY;



            // slow movement

            y -=
                star.speed;



            if (y < -10) {

                y =
                    canvas.height +
                    10;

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
                `rgba(255,255,255,${opacity})`;


            ctx.fill();


        }
    );


    requestAnimationFrame(
        drawStars
    );

}



// =====================================================
// START CANVAS
// =====================================================

resizeCanvas();

requestAnimationFrame(
    drawStars
);



// =====================================================
// HEADER SCROLL EFFECT
// =====================================================

const header =
    document.querySelector(
        ".profile-header"
    );


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 60) {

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
// SMOOTH ANCHOR SCROLL
// =====================================================

document.querySelectorAll(
    'a[href^="#"]'
).forEach(
    (link) => {

        link.addEventListener(
            "click",
            (event) => {

                const target =
                    document.querySelector(
                        link.getAttribute(
                            "href"
                        )
                    );


                if (!target) return;


                event.preventDefault();


                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }
        );

    }
);



// =====================================================
// SCROLL REVEAL
// =====================================================

const revealElements =
    document.querySelectorAll(
        ".skill-card, .about-grid, .work-content, .social-card"
    );


revealElements.forEach(
    (element) => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";

    }
);



const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    (element) => {

        observer.observe(
            element
        );

    }
);



// =====================================================
// SKILL CARD STAGGER
// =====================================================

document
    .querySelectorAll(
        ".skill-card"
    )
    .forEach(
        (card, index) => {

            card.style.transitionDelay =
                `${index * 70}ms`;

        }
    );



// =====================================================
// PROFILE PHOTO MOUSE PARALLAX
// =====================================================

const profileVisual =
    document.querySelector(
        ".profile-visual"
    );


if (profileVisual) {

    window.addEventListener(
        "mousemove",
        (event) => {

            const x =
                (event.clientX /
                window.innerWidth -
                0.5);

            const y =
                (event.clientY /
                window.innerHeight -
                0.5);


            profileVisual.style.transform =
                `translate(
                    ${x * 8}px,
                    ${y * 8}px
                )`;

        }
    );

}



// =====================================================
// VIDEO FALLBACK
// =====================================================

const spaceVideo =
    document.querySelector(
        ".space-background video"
    );


if (spaceVideo) {

    spaceVideo.play().catch(
        () => {

            console.log(
                "Video autoplay was blocked."
            );

        }
    );

}



// =====================================================
// REDUCE MOTION SUPPORT
// =====================================================

const reducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (reducedMotion.matches) {

    document.documentElement.style
        .scrollBehavior = "auto";

}