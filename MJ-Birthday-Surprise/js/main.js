
/* =========================================
   MJ BIRTHDAY SURPRISE
   MAIN JAVASCRIPT
========================================= */


/* 1. Initialize Website */

function initializeWebsite() {

    initializeNavigation();

    initializeSmoothScroll();

    initializeAnimations();

}


/* 2. Initialize Navigation */

function initializeNavigation() {

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* 3. Initialize Smooth Scroll */

function initializeSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

}


/* 4. Initialize Animations */

function initializeAnimations() {

    document.body.classList.add("website-loaded");

}


// Start Website
document.addEventListener("DOMContentLoaded", function () {

    initializeWebsite();

});
