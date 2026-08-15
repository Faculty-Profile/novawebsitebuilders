/* =========================================================
   NOVA WEBSITE BUILDERS
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   PROJECT DATA
========================================================= */

/*
    BRO — THIS IS THE MAIN PART YOU WILL EDIT.

    For every website:

    image   = screenshot/photo of your website
    website = actual website URL

    Example:

    image:
    "https://yourdomain.com/images/faculty.jpg"

    website:
    "https://faculty.yourdomain.com"

*/


const projects = [

    {

        number: "01",

        type: "FACULTY WEBSITE",

        title: "Faculty Profile 01",

        description:
            "A professional academic website designed around information, achievements and digital identity.",

        image:
            "https://placehold.co/1200x800/090909/ff6500?text=FACULTY+01",

        website:
            "#"

    },


    {

        number: "02",

        type: "FACULTY WEBSITE",

        title: "Faculty Profile 02",

        description:
            "A modern faculty website combining clean information architecture with a strong visual identity.",

        image:
            "https://placehold.co/1200x800/090909/ff6500?text=FACULTY+02",

        website:
            "#"

    },


    {

        number: "03",

        type: "FACULTY WEBSITE",

        title: "Faculty Profile 03",

        description:
            "A focused academic web experience built to present professional information clearly.",

        image:
            "https://placehold.co/1200x800/090909/ff6500?text=FACULTY+03",

        website:
            "#"

    },


    {

        number: "04",

        type: "COMMUNITY PLATFORM",

        title: "Puduvai Thirukkural Mandram",

        description:
            "A digital community platform created around Tamil literature, discussion and Thirukkural culture.",

        image:
            "https://placehold.co/1200x800/090909/ff6500?text=PUDUVAI+THIRUKKURAL+MANDRAM",

        website:
            "#"

    }

];


/* =========================================================
   BUILD PROJECTS
========================================================= */

const projectGrid =
    document.getElementById(
        "projectGrid"
    );


projects.forEach(
    (project) => {

        const article =
            document.createElement(
                "article"
            );

        article.className =
            "project reveal";


        article.innerHTML = `

            <div class="project-preview">

                <img
                    src="${project.image}"
                    alt="${project.title}"
                    loading="lazy"
                >

                <div class="project-overlay"></div>

                <span class="project-number">
                    ${project.number}
                </span>

                <span class="project-type">
                    ${project.type}
                </span>

            </div>


            <div class="project-title">

                <h3>
                    ${project.title}
                </h3>

                <p>
                    ${project.description}
                </p>

            </div>


            <div class="project-actions">

                <a
                    href="${project.website}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    VISIT WEBSITE ↗
                </a>

            </div>

        `;


        projectGrid.appendChild(
            article
        );

    }
);

/* =========================================================
   MENU
========================================================= */

const menuButton =
    document.getElementById(
        "menuButton"
    );

const menuOverlay =
    document.getElementById(
        "menuOverlay"
    );

const menuClose =
    document.getElementById(
        "menuClose"
    );


function openMenu() {

    menuOverlay.classList.add(
        "open"
    );

    document.body.classList.add(
        "menu-open"
    );

}


function closeMenu() {

    menuOverlay.classList.remove(
        "open"
    );

    document.body.classList.remove(
        "menu-open"
    );

}


menuButton.addEventListener(
    "click",
    openMenu
);


menuClose.addEventListener(
    "click",
    closeMenu
);


document
    .querySelectorAll(
        "[data-close-menu]"
    )
    .forEach(
        link => {

            link.addEventListener(
                "click",
                closeMenu
            );

        }
    );


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeMenu();

        }

    }
);


/* =========================================================
   CANVAS SPACE
========================================================= */

const canvas =
    document.getElementById(
        "spaceCanvas"
    );

const ctx =
    canvas.getContext("2d");


let width =
    window.innerWidth;

let height =
    window.innerHeight;


let stars = [];

let shootingStars = [];


function resizeCanvas() {

    width =
        window.innerWidth;

    height =
        window.innerHeight;


    const dpr =
        Math.min(
            window.devicePixelRatio || 1,
            2
        );


    canvas.width =
        width * dpr;

    canvas.height =
        height * dpr;

    canvas.style.width =
        width + "px";

    canvas.style.height =
        height + "px";


    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );


    createStars();

}


window.addEventListener(
    "resize",
    resizeCanvas
);


function createStars() {

    stars = [];


    const amount =
        Math.min(
            500,
            Math.floor(
                width * height /
                3000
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
                width,

            y:
                Math.random() *
                height,

            size:
                Math.random() *
                1.5 +
                .2,

            speed:
                Math.random() *
                .3 +
                .03,

            alpha:
                Math.random() *
                .8 +
                .1,

            phase:
                Math.random() *
                Math.PI * 2

        });

    }

}


resizeCanvas();


/* =========================================================
   SPACE ANIMATION
========================================================= */

function drawSpace() {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    stars.forEach(
        star => {

            star.y -=
                star.speed;

            star.phase +=
                .015;


            if (
                star.y < -5
            ) {

                star.y =
                    height + 5;

            }


            const alpha =
                star.alpha +
                Math.sin(
                    star.phase
                ) * .15;


            ctx.beginPath();


            ctx.arc(
                star.x,
                star.y,
                star.size,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `rgba(
                    255,
                    130,
                    70,
                    ${Math.max(
                        .05,
                        alpha
                    )}
                )`;


            ctx.fill();

        }
    );


    shootingStars =
        shootingStars.filter(
            star => {

                star.x +=
                    star.speedX;

                star.y +=
                    star.speedY;

                star.life -=
                    .02;


                const gradient =
                    ctx.createLinearGradient(
                        star.x,
                        star.y,
                        star.x -
                            star.speedX *
                            15,
                        star.y -
                            star.speedY *
                            15
                    );


                gradient.addColorStop(
                    0,
                    `rgba(
                        255,
                        170,
                        90,
                        ${star.life}
                    )`
                );


                gradient.addColorStop(
                    1,
                    "rgba(255,80,0,0)"
                );


                ctx.beginPath();

                ctx.moveTo(
                    star.x,
                    star.y
                );

                ctx.lineTo(
                    star.x -
                        star.speedX *
                        15,
                    star.y -
                        star.speedY *
                        15
                );

                ctx.strokeStyle =
                    gradient;

                ctx.lineWidth = 1.5;

                ctx.stroke();


                return (
                    star.life > 0
                );

            }
        );


    requestAnimationFrame(
        drawSpace
    );

}


drawSpace();


/* =========================================================
   SHOOTING STARS
========================================================= */

function createShootingStar() {

    shootingStars.push({

        x:
            Math.random() *
            width,

        y:
            Math.random() *
            height *
            .5,

        speedX:
            7 +
            Math.random() * 5,

        speedY:
            5 +
            Math.random() * 5,

        life: 1

    });

}


setInterval(
    createShootingStar,
    2400
);


/* =========================================================
   CURSOR GLOW
========================================================= */

const cursorGlow =
    document.querySelector(
        ".cursor-glow"
    );


document.addEventListener(
    "mousemove",
    event => {

        cursorGlow.style.left =
            event.clientX + "px";

        cursorGlow.style.top =
            event.clientY + "px";

    }
);


/* =========================================================
   NOVA PARALLAX
========================================================= */

const nova =
    document.getElementById(
        "novaSystem"
    );


document.addEventListener(
    "mousemove",
    event => {

        if (
            window.innerWidth < 700
        ) {
            return;
        }


        const x =
            event.clientX /
            window.innerWidth -
            .5;


        const y =
            event.clientY /
            window.innerHeight -
            .5;


        nova.style.transform =

            `
            translate(
                ${x * 25}px,
                ${y * 25}px
            )
            translate(-50%,-50%)
            `;

    }
);


/* =========================================================
   SCROLL REVEAL
========================================================= */

function setupReveal() {

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    const observer =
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
                                "translateY(0)";

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: .12
            }
        );


    elements.forEach(
        element => {

            element.style.opacity =
                "0";

            element.style.transform =
                "translateY(50px)";

            element.style.transition =
                "1s cubic-bezier(.16,1,.3,1)";


            observer.observe(
                element
            );

        }
    );

}


setupReveal();


/* =========================================================
   PROJECT TILT
========================================================= */

document
    .querySelectorAll(
        ".project-preview"
    )
    .forEach(
        preview => {

            preview.addEventListener(
                "mousemove",
                event => {

                    if (
                        window.innerWidth < 800
                    ) {
                        return;
                    }


                    const rect =
                        preview.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const rotateY =
                        (
                            x -
                            rect.width / 2
                        )
                        /
                        rect.width *
                        5;


                    const rotateX =
                        (
                            y -
                            rect.height / 2
                        )
                        /
                        rect.height *
                        -5;


                    preview.style.transform =

                        `
                        perspective(1000px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        translateY(-8px)
                        `;

                }
            );


            preview.addEventListener(
                "mouseleave",
                () => {

                    preview.style.transform =
                        "";

                }
            );

        }
    );


/* =========================================================
   VIDEO FALLBACK
========================================================= */

const video =
    document.getElementById(
        "spaceVideo"
    );


video.addEventListener(
    "error",
    () => {

        video.style.display =
            "none";

    }
);


/* =========================================================
   NOVA CLICK PARTICLES
========================================================= */

const saturn =
    document.querySelector(
        ".saturn"
    );


saturn.style.pointerEvents =
    "auto";

saturn.style.cursor =
    "pointer";


saturn.addEventListener(
    "click",
    () => {

        for (
            let i = 0;
            i < 40;
            i++
        ) {

            createParticle();

        }

    }
);


function createParticle() {

    const particle =
        document.createElement(
            "span"
        );


    particle.style.position =
        "fixed";

    particle.style.left =
        "50%";

    particle.style.top =
        "50%";

    particle.style.width =
        Math.random() * 4 +
        2 +
        "px";

    particle.style.height =
        particle.style.width;

    particle.style.borderRadius =
        "50%";

    particle.style.background =
        "#ff6500";

    particle.style.boxShadow =
        "0 0 15px #ff6500";

    particle.style.zIndex =
        "999";

    document.body.appendChild(
        particle
    );


    const angle =
        Math.random() *
        Math.PI *
        2;


    const distance =
        100 +
        Math.random() *
        250;


    const x =
        Math.cos(angle) *
        distance;


    const y =
        Math.sin(angle) *
        distance;


    const animation =
        particle.animate(
            [
                {
                    transform:
                        "translate(-50%,-50%) scale(1)",
                    opacity: 1
                },

                {
                    transform:
                        `
                        translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(0)
                        `,
                    opacity: 0
                }
            ],
            {
                duration:
                    700 +
                    Math.random() *
                    600,

                easing:
                    "cubic-bezier(.16,1,.3,1)"
            }
        );


    animation.onfinish =
        () => {

            particle.remove();

        };

}