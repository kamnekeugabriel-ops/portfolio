/* =========================================================
   KAMNEKEU FOYET ANGE GABRIEL
   PORTFOLIO — MAIN JAVASCRIPT
   ========================================================= */


/* =========================================================
   1. WAIT FOR THE PAGE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();
    initTheme();
    initLanguage();
    initMobileMenu();
    initScrollReveal();
    initProgressBars();
    initCertificateModal();
    initTerminal();
    initActiveNavigation();
    initContactForm();

});


/* =========================================================
   2. LOADING SCREEN
   ========================================================= */

function initLoader() {

    const loader = document.querySelector(".page-loader");

    if (!loader) return;

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

                document.body.classList.remove("no-scroll");

            }, 500);

        }, 900);

    });

}


/* =========================================================
   3. DARK / LIGHT MODE
   ========================================================= */

function initTheme() {

    const themeToggle =
        document.querySelector("[data-theme-toggle]");

    if (!themeToggle) return;


    const savedTheme =
        localStorage.getItem("portfolio-theme");


    if (savedTheme === "light") {

        document.body.classList.add("light-theme");

    }


    updateThemeIcon();


    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");


        const isLight =
            document.body.classList.contains("light-theme");


        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );


        updateThemeIcon();

    });


    function updateThemeIcon() {

        const icon =
            themeToggle.querySelector("i");

        if (!icon) return;


        const isLight =
            document.body.classList.contains("light-theme");


        icon.className =
            isLight
                ? "fas fa-sun"
                : "fas fa-moon";

    }

}


/* =========================================================
   4. LANGUAGE SYSTEM
   ========================================================= */

function initLanguage() {

    const languageToggle =
        document.querySelector("[data-language-toggle]");

    if (!languageToggle) return;


    const savedLanguage =
        localStorage.getItem("portfolio-language") || "en";


    applyLanguage(savedLanguage);


    languageToggle.addEventListener("click", () => {

        const currentLanguage =
            document.documentElement.lang || "en";


        const newLanguage =
            currentLanguage === "en"
                ? "fr"
                : "en";


        applyLanguage(newLanguage);


        localStorage.setItem(
            "portfolio-language",
            newLanguage
        );

    });


    function applyLanguage(language) {

        document.documentElement.lang =
            language;


        document
            .querySelectorAll("[data-en]")
            .forEach(element => {

                const english =
                    element.dataset.en;

                const french =
                    element.dataset.fr;


                if (language === "fr" && french) {

                    element.innerHTML = french;

                } else {

                    element.innerHTML = english;

                }

            });


        const languageText =
            languageToggle.querySelector(
                "[data-language-text]"
            );


        if (languageText) {

            languageText.textContent =
                language === "en"
                    ? "FR"
                    : "EN";

        }

    }

}


/* =========================================================
   5. MOBILE NAVIGATION
   ========================================================= */

function initMobileMenu() {

    const menuToggle =
        document.querySelector(".menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");


    if (!menuToggle || !navLinks) return;


    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");

        navLinks.classList.toggle("active");

        document.body.classList.toggle(
            "no-scroll"
        );

    });


    navLinks
        .querySelectorAll(".nav-link")
        .forEach(link => {

            link.addEventListener("click", () => {

                menuToggle.classList.remove(
                    "active"
                );

                navLinks.classList.remove(
                    "active"
                );

                document.body.classList.remove(
                    "no-scroll"
                );

            });

        });

}


/* =========================================================
   6. SCROLL REVEAL ANIMATIONS
   ========================================================= */

function initScrollReveal() {

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    if (!elements.length) return;


    const observer =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting)
                        return;


                    entry.target.classList.add(
                        "visible"
                    );


                    observer.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.15
            }
        );


    elements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================================
   7. ANIMATED PROGRESS BARS
   ========================================================= */

function initProgressBars() {

    const progressBars =
        document.querySelectorAll(
            ".progress-fill"
        );


    if (!progressBars.length) return;


    const observer =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting)
                        return;


                    const bar =
                        entry.target;


                    const progress =
                        bar.dataset.progress;


                    if (progress) {

                        bar.style.width =
                            `${progress}%`;

                    }


                    observer.unobserve(bar);

                });

            },
            {
                threshold: 0.5
            }
        );


    progressBars.forEach(bar => {

        observer.observe(bar);

    });

}


/* =========================================================
   8. CERTIFICATE MODAL
   ========================================================= */

function initCertificateModal() {

    const modal =
        document.querySelector(
            ".certificate-modal"
        );


    if (!modal) return;


    const modalImage =
        modal.querySelector("img");


    const closeButton =
        modal.querySelector(
            ".modal-close"
        );


    const certificateButtons =
        document.querySelectorAll(
            "[data-certificate]"
        );


    certificateButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const image =
                    button.dataset.certificate;


                if (!image) return;


                modalImage.src =
                    image;


                modal.classList.add(
                    "active"
                );


                document.body.classList.add(
                    "no-scroll"
                );

            }
        );

    });


    function closeModal() {

        modal.classList.remove(
            "active"
        );


        document.body.classList.remove(
            "no-scroll"
        );

    }


    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeModal
        );

    }


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                closeModal();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeModal();

            }

        }
    );

}


/* =========================================================
   9. INTERACTIVE TERMINAL
   ========================================================= */

function initTerminal() {

    const terminalInput =
        document.querySelector(
            "#terminal-input"
        );


    const terminalOutput =
        document.querySelector(
            "#terminal-output"
        );


    if (
        !terminalInput ||
        !terminalOutput
    ) return;


    const commands = {

        help: `
            <p>
                <span>Available commands:</span>
            </p>

            <p>
                <span>whoami</span>
                — Who I am
            </p>

            <p>
                <span>about</span>
                — About me
            </p>

            <p>
                <span>skills</span>
                — Technical skills
            </p>

            <p>
                <span>projects</span>
                — My projects
            </p>

            <p>
                <span>contact</span>
                — Contact information
            </p>

            <p>
                <span>clear</span>
                — Clear terminal
            </p>
        `,


        whoami: `
            <p>
                <span>KAMNEKEU FOYET ANGE GABRIEL</span>
            </p>

            <p>
                Network & Security Student
            </p>

            <p>
                Aspiring Cybersecurity Engineer
            </p>
        `,


        about: `
            <p>
                I am a Network & Security student
                passionate about cybersecurity,
                Linux, networking and technology.
            </p>

            <p>
                My goal is to become a skilled
                cybersecurity engineer.
            </p>
        `,


        skills: `
            <p>
                <span>Technical Skills</span>
            </p>

            <p>
                Cybersecurity ........ 55%
            </p>

            <p>
                Linux Administration . 55%
            </p>

            <p>
                Networking ........... 70%
            </p>

            <p>
                Development .......... 50%
            </p>

            <p>
                Soft Skills .......... 80%
            </p>
        `,


        projects: `
            <p>
                <span>Featured Projects</span>
            </p>

            <p>
                • Secure Guest Wi-Fi Captive Portal
            </p>

            <p>
                • AntiScam237
            </p>

            <p>
                • Cybersecurity Labs
            </p>
        `,


        contact: `
            <p>
                <span>Email:</span>
                kamnekeugabriel@gmail.com
            </p>

            <p>
                <span>Phone:</span>
                +237 652816710
            </p>
        `

    };


    function printCommand(
        command
    ) {

        const commandLine =
            document.createElement("p");


        commandLine.innerHTML = `
            <span>
                guest@portfolio:~$
            </span>
            ${escapeHTML(command)}
        `;


        terminalOutput.appendChild(
            commandLine
        );

    }


    function printOutput(
        output
    ) {

        const outputElement =
            document.createElement("div");


        outputElement.innerHTML =
            output;


        terminalOutput.appendChild(
            outputElement
        );

    }


    function clearTerminal() {

        terminalOutput.innerHTML = "";

    }


    function executeCommand(
        command
    ) {

        const normalizedCommand =
            command
                .trim()
                .toLowerCase();


        if (!normalizedCommand)
            return;


        printCommand(
            normalizedCommand
        );


        if (
            normalizedCommand ===
            "clear"
        ) {

            clearTerminal();

            return;

        }


        if (
            commands[
                normalizedCommand
            ]
        ) {

            printOutput(
                commands[
                    normalizedCommand
                ]
            );

            return;

        }


        printOutput(`
            <p>
                Command not found:
                <span>
                    ${escapeHTML(
                        normalizedCommand
                    )}
                </span>
            </p>

            <p>
                Type
                <span>help</span>
                to see available commands.
            </p>
        `);

    }


    terminalInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Enter"
            ) return;


            const command =
                terminalInput.value;


            executeCommand(
                command
            );


            terminalInput.value = "";


            terminalOutput.scrollTop =
                terminalOutput.scrollHeight;

        }
    );

}


/* =========================================================
   10. PROTECT TERMINAL OUTPUT
   ========================================================= */

function escapeHTML(text) {

    const element =
        document.createElement("div");


    element.textContent =
        text;


    return element.innerHTML;

}


/* =========================================================
   11. ACTIVE NAVIGATION
   ========================================================= */

function initActiveNavigation() {

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    const links =
        document.querySelectorAll(
            ".nav-link"
        );


    if (
        !sections.length ||
        !links.length
    ) return;


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    ) return;


                    const id =
                        entry.target.id;


                    links.forEach(link => {

                        link.classList.remove(
                            "active"
                        );


                        if (
                            link.getAttribute(
                                "href"
                            ) === `#${id}`
                        ) {

                            link.classList.add(
                                "active"
                            );

                        }

                    });

                });

            },
            {
                rootMargin:
                    "-30% 0px -60% 0px"
            }
        );


    sections.forEach(section => {

        observer.observe(section);

    });

}


/* =========================================================
   12. CONTACT FORM
   ========================================================= */

function initContactForm() {

    const form =
        document.querySelector(
            "#contact-form"
        );


    if (!form) return;


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                form.querySelector(
                    "#name"
                )?.value.trim();


            const email =
                form.querySelector(
                    "#email"
                )?.value.trim();


            const message =
                form.querySelector(
                    "#message"
                )?.value.trim();


            if (
                !name ||
                !email ||
                !message
            ) {

                showFormMessage(
                    "Please fill in all fields."
                );

                return;

            }


            const subject =
                encodeURIComponent(
                    `Portfolio contact from ${name}`
                );


            const body =
                encodeURIComponent(
                    `Name: ${name}

Email: ${email}

Message:

${message}`
                );


            window.location.href =
                `mailto:kamnekeugabriel@gmail.com?subject=${subject}&body=${body}`;

        }
    );


    function showFormMessage(
        message
    ) {

        let messageElement =
            form.querySelector(
                ".form-message"
            );


        if (!messageElement) {

            messageElement =
                document.createElement(
                    "p"
                );

            messageElement.className =
                "form-message";


            form.appendChild(
                messageElement
            );

        }


        messageElement.textContent =
            message;


        messageElement.style.color =
            "var(--gold)";


        messageElement.style.marginTop =
            "15px";


        messageElement.style.fontSize =
            "0.8rem";

    }

}


/* =========================================================
   13. HEADER SHADOW ON SCROLL
   ========================================================= */

window.addEventListener(
    "scroll",
    () => {

        const header =
            document.querySelector(
                ".header"
            );


        if (!header) return;


        if (window.scrollY > 30) {

            header.style.boxShadow =
                "0 10px 30px rgba(0,0,0,.12)";

        } else {

            header.style.boxShadow =
                "none";

        }

    }
);


/* =========================================================
   14. CURRENT YEAR
   ========================================================= */

const yearElements =
    document.querySelectorAll(
        "[data-current-year]"
    );


yearElements.forEach(
    element => {

        element.textContent =
            new Date().getFullYear();

    }
);