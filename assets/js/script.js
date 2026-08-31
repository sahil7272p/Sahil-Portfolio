$(document).ready(function () {

    // Menu toggle
    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    // Scroll + Load
    $(window).on('scroll load', function () {
        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // ✅ scroll spy with navbar height offset
        let navbarHeight = $('.navbar').outerHeight();
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - navbarHeight - 50;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // ✅ smooth scrolling with offset
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();

        let target = $(this).attr('href');
        let navbarHeight = $('.navbar').outerHeight();

        $('html, body').animate({
            scrollTop: $(target).offset().top - navbarHeight
        }, 500, 'linear');
    });

    // Email form submission
    document.getElementById("contact-form").addEventListener("submit", async function (e) {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);
        const popup = document.getElementById("thankyou-popup");

        const response = await fetch(form.action, {
            method: form.method,
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            form.reset();
            popup.style.display = "flex";

            // Auto-hide after 4 seconds
            setTimeout(() => {
                popup.style.display = "none";
            }, 4000);
        } else {
            alert("❌ Form Submission Failed! Try Again.");
        }
    });
});

// Typed.js effect

var typed = new Typed(".typing-text", {
    strings: [
        "SW/App/Cloud Tech Support",
        "Windows Server Administration",
        "Cloud & Application Support",
        "IT Infrastructure",
        "Networking",
        "IT Operations"
    ],

    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});

async function fetchData(type = "skills") {

    const url = type === "skills"
        ? "./skills.json"
        : "./projects/projects.json";

    try {

        console.log("Loading:", url);

        const response = await fetch(url);

        console.log("Response status:", response.status);

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}: ${response.statusText}`
            );
        }

        const data = await response.json();

        console.log("JSON data:", data);

        return data;

    } catch (error) {

        console.error("❌ ERROR:", error);

        return null;
    }
}
// ==========================================
// SHOW SKILLS
// ==========================================

function showSkills(skills) {

    const skillsContainer =
        document.getElementById("skillsContainer");

    if (!skillsContainer) {
        console.error("❌ skillsContainer not found!");
        return;
    }

    console.log("Skills received:", skills);

    let skillHTML = "";

    skills.forEach(function (skill) {

        skillHTML += `
            <div class="bar">

                <div class="info">

                    <img
                        src="${skill.icon}"
                        alt="${skill.name}"
                        width="48"
                        height="48"
                        loading="lazy"
                    >

                    <span>${skill.name}</span>

                </div>

            </div>
        `;

    });

    skillsContainer.innerHTML = skillHTML;


    // Apply tilt after skills are created
    if (typeof VanillaTilt !== "undefined") {

        VanillaTilt.init(
            document.querySelectorAll("#skillsContainer .bar"),
            {
                max: 10,
                speed: 400
            }
        );

    }

}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    let projectHTML = "";
    projects.slice(0, 10).filter(project => project.category != "android").forEach(project => {
        projectHTML += `
        <div class="box tilt">
            <img draggable="false" src="/assets/images/projects/${project.image}.png" alt="project" />
            <div class="content">
                <div class="tag">
                    <h3>${project.name}</h3>
                </div>
                <div class="desc">
                    <p>${project.desc}</p>
                    <div class="btns">
                        <a href="${project.links.view}" class="btn" target="_blank"><i class="fas fa-eye"></i> View</a>
                        <a href="${project.links.code}" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>
                    </div>
                </div>
            </div>
        </div>`;
    });
    projectsContainer.innerHTML = projectHTML;

    // Tilt effect
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });

    // Scroll reveal animation
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: false   // ✅ reveal only once
    });

    srtop.reveal('.work .box', { interval: 200 });
}

fetchData("skills").then(function (data) {

    if (data) {
        showSkills(data);
    } else {

        const container =
            document.getElementById("skillsContainer");

        container.innerHTML = `
            <div style="
                width:100%;
                text-align:center;
                padding:30px;
                color:#333;
                font-size:18px;
            ">
                ❌ Failed to load skills.json
            </div>
        `;
    }

});

// Global tilt
VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});

// ✅ Scroll Reveal Animations (reset = false)
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: false   // 👈 important
});

srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });
srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });

srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });

srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.skills .container .bar', { delay: 400 });

srtop.reveal('.education .box', { interval: 200 });

srtop.reveal('.work .box', { interval: 200 });

srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });

// Disable Developer Tools
document.onkeydown = function (e) {
    if (e.keyCode == 123 || 
        (e.ctrlKey && e.shiftKey && ['I', 'C', 'J'].includes(String.fromCharCode(e.keyCode))) ||
        (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0))) {
        return false;
    }
};
