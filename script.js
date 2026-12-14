/* ==========================================
   KIRAN STUDIOS
   JAVASCRIPT
========================================== */


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

const navbar =
    document.querySelector(".navbar");

const scrollProgress =
    document.querySelector(".scroll-progress");


/* ==========================================
   SCROLL EFFECTS
========================================== */

window.addEventListener("scroll", function () {

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 40
    );

    const scrollRange =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        scrollRange > 0
            ? window.scrollY / scrollRange
            : 0;

    scrollProgress.style.transform =
        `scaleX(${progress})`;

});


/* ==========================================
   HERO IMAGE TILT
========================================== */

const heroVisual =
    document.querySelector(".hero-visual");

const heroMainImage =
    document.querySelector(".hero-image-main");


if (
    heroVisual &&
    heroMainImage &&
    window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches
) {

    heroVisual.addEventListener(
        "mousemove",
        function (event) {

            const bounds =
                heroVisual.getBoundingClientRect();

            const x =
                (event.clientX - bounds.left) /
                bounds.width -
                .5;

            const y =
                (event.clientY - bounds.top) /
                bounds.height -
                .5;

            heroMainImage.style.transform =
                `rotateY(${x * 5}deg) ` +
                `rotateX(${y * -5}deg) ` +
                `translate(${x * 4}px, ${y * 4}px)`;

        }
    );


    heroVisual.addEventListener(
        "mouseleave",
        function () {

            heroMainImage.style.transform =
                "rotateY(0deg) rotateX(0deg)";

        }
    );

}


/* ==========================================
   SERVICE CARD TILT
========================================== */

const serviceCards =
    document.querySelectorAll(".service-card");


if (
    window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches
) {

    serviceCards.forEach(function (card) {

        card.addEventListener(
            "mousemove",
            function (event) {

                const bounds =
                    card.getBoundingClientRect();

                const x =
                    (event.clientX - bounds.left) /
                    bounds.width -
                    .5;

                const y =
                    (event.clientY - bounds.top) /
                    bounds.height -
                    .5;

                card.style.transform =
                    `translateY(-8px) ` +
                    `rotateX(${y * -4}deg) ` +
                    `rotateY(${x * 4}deg)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.transform =
                    "translateY(0) rotateX(0) rotateY(0)";

            }
        );

    });

}


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const navMenuLinks =
    document.querySelectorAll(".nav-links a");

const trackedSections =
    document.querySelectorAll(
        "main section[id]"
    );


if (
    "IntersectionObserver" in window &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    const revealObserver =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "is-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("is-visible");

    });

}


/* ==========================================
   ACTIVE NAVIGATION
========================================== */

if (
    "IntersectionObserver" in window &&
    trackedSections.length
) {

    const sectionObserver =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        navMenuLinks.forEach(
                            function (link) {

                                link.classList.toggle(
                                    "active",
                                    link.getAttribute("href") ===
                                        `#${entry.target.id}`
                                );

                            }
                        );

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55%",
                threshold: 0
            }
        );


    trackedSections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}


menuToggle.addEventListener("click", function () {

    const isOpen =
        navLinks.classList.toggle("active");

    menuToggle.classList.toggle(
        "active",
        isOpen
    );

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

});


/* Close mobile menu when link is clicked */

document
    .querySelectorAll(".nav-links a")
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                navLinks.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });



/* ==========================================
   BOOKING MODAL
========================================== */

const bookingModal =
    document.getElementById("bookingModal");


const bookSessionBtn =
    document.getElementById("bookSessionBtn");


const aboutBookBtn =
    document.getElementById("aboutBookBtn");


const contactBookBtn =
    document.getElementById("contactBookBtn");


const closeBooking =
    document.getElementById("closeBooking");


const bookingForm =
    document.getElementById("bookingForm");


const bookingSuccess =
    document.getElementById("bookingSuccess");



/* ==========================================
   OPEN BOOKING FORM
========================================== */

function openBookingForm() {

    bookingForm.style.display =
        "";

    bookingSuccess.classList.remove(
        "active"
    );

    bookingForm.reset();

    bookingModal.classList.add("active");

    document.body.style.overflow = "hidden";

}



/* ==========================================
   CLOSE BOOKING FORM
========================================== */

function closeBookingForm() {

    bookingModal.classList.remove("active");

    document.body.style.overflow = "";

    bookingForm.style.display =
        "";

    bookingSuccess.classList.remove(
        "active"
    );

}



/* Buttons that open booking form */

bookSessionBtn.addEventListener(
    "click",
    openBookingForm
);


aboutBookBtn.addEventListener(
    "click",
    function () {

        window.location.href =
            "mailto:bathulajames2005@gmail.com";

    }
);


contactBookBtn.addEventListener(
    "click",
    function () {

        window.open(
            "https://wa.me/919391023210",
            "_blank"
        );

    }
);



/* Close button */

closeBooking.addEventListener(
    "click",
    closeBookingForm
);



/* Close when clicking outside */

bookingModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === bookingModal
        ) {

            closeBookingForm();

        }

    }
);



/* ==========================================
   ESCAPE KEY
========================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            bookingModal.classList.contains("active")
        ) {

            closeBookingForm();

        }

    }
);



/* ==========================================
   SET MINIMUM DATE
========================================== */

const dateInput =
    document.getElementById("date");


const earliestDate =
    new Date();


earliestDate.setDate(
    earliestDate.getDate() + 2
);


const year =
    earliestDate.getFullYear();


const month =
    String(
        earliestDate.getMonth() + 1
    ).padStart(2, "0");


const day =
    String(
        earliestDate.getDate()
    ).padStart(2, "0");


const earliestDateString =
    `${year}-${month}-${day}`;


dateInput.min = earliestDateString;



/* ==========================================
   BOOKING FORM SUBMISSION
========================================== */

bookingForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        /* Get customer information */

        const name =
            document
                .getElementById("name")
                .value
                .trim();


        const phone =
            document
                .getElementById("phone")
                .value
                .trim();


        const email =
            document
                .getElementById("email")
                .value
                .trim();


        const service =
            document
                .getElementById("service")
                .value;


        const date =
            document
                .getElementById("date")
                .value;


        const time =
            document
                .getElementById("time")
                .value;


        const address =
            document
                .getElementById("address")
                .value
                .trim();


        const message =
            document
                .getElementById("message")
                .value
                .trim();



        /* ==========================================
           KIRAN STUDIOS WHATSAPP NUMBER

           Country code: India = 91

           Number:
           9391023210

           WhatsApp format:
           919391023210
        ========================================== */

        const whatsappNumber =
            "919391023210";



        /* ==========================================
           CREATE WHATSAPP MESSAGE
        ========================================== */

        const whatsappMessage =

`🔔 NEW BOOKING REQUEST - KIRAN STUDIOS

━━━━━━━━━━━━━━━━━━

👤 CUSTOMER DETAILS

Name: ${name}

Phone: ${phone}

Email: ${email || "Not provided"}

━━━━━━━━━━━━━━━━━━

📷 SESSION DETAILS

Service: ${service}

📅 Date: ${date}

🕐 Time: ${time}

━━━━━━━━━━━━━━━━━━

📍 SHOOT LOCATION

${address}

━━━━━━━━━━━━━━━━━━

📝 ADDITIONAL DETAILS

${message || "No additional details provided."}

━━━━━━━━━━━━━━━━━━

Thank you for choosing Kiran Studios!`;



        /* ==========================================
           CREATE WHATSAPP URL
        ========================================== */

        const whatsappURL =

            "https://wa.me/" +

            whatsappNumber +

            "?text=" +

            encodeURIComponent(
                whatsappMessage
            );



        /* ==========================================
           OPEN WHATSAPP
        ========================================== */

        window.open(
            whatsappURL,
            "_blank"
        );



        /* ==========================================
           SHOW SUCCESS MESSAGE
        ========================================== */

        bookingForm.style.display =
            "none";


        bookingSuccess.classList.add(
            "active"
        );

    }
);