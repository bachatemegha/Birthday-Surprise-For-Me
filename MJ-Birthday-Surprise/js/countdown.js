
/* =================================
   MJ BIRTHDAY - COUNTDOWN & WEBSITE LOCK
================================= */

document.addEventListener("DOMContentLoaded", function () {

    // BIRTHDAY DATE: 15 NOVEMBER 2026, 12:00 AM
    const birthdayDate = new Date(2026, 10, 3, 14, 3, 0);

    const currentPage = window.location.pathname;

    const isCountdownPage = currentPage.endsWith("countdown.html");

    const isProtectedPage =
        currentPage === "/" ||
        currentPage.endsWith("/index.html") ||
        currentPage.endsWith("/memories.html") ||
        currentPage.endsWith("/surprise.html");

    // CHECK WEBSITE ACCESS
    if (new Date() < birthdayDate && isProtectedPage) {
        window.location.replace("countdown.html");
        return;
    }

    // COUNTDOWN PAGE
    if (isCountdownPage) {

        const daysElement = document.getElementById("days");
        const hoursElement = document.getElementById("hours");
        const minutesElement = document.getElementById("minutes");
        const secondsElement = document.getElementById("seconds");

        let countdownTimer;

        // BIRTHDAY CELEBRATION
        function startBirthdayCelebration() {

            const celebration = document.createElement("div");

            celebration.id = "birthdayCelebration";

            celebration.innerHTML = `
                <div class="celebration-content">

                    <div class="celebration-fireworks">
                        🎆 🎇 🎉 🎇 🎆
                    </div>

                    <h1>THE WAIT IS OVER!</h1>

                    <h2>Happy Birthday Meghaduu! ❤️</h2>

                    <p>Your special day has finally arrived!</p>

                    <button id="startCelebrationButton">
                        🎉 Celebrate MJ's Birthday 🎉
                    </button>

                </div>
            `;

            document.body.appendChild(celebration);

            // CELEBRATION BUTTON
            document.getElementById("startCelebrationButton")
                .addEventListener("click", function () {

                    this.style.display = "none";

                    const symbols = [
                        "🎉", "🎊", "✨", "💖",
                        "🎆", "🎇", "🧨"
                    ];

                    // CREATE FALLING CONFETTI
                    for (let i = 0; i < 100; i++) {

                        const particle = document.createElement("span");

                        particle.className = "celebration-particle";

                        particle.textContent =
                            symbols[Math.floor(Math.random() * symbols.length)];

                        particle.style.left = Math.random() * 100 + "%";

                        particle.style.animationDelay =
                            Math.random() * 2 + "s";

                        particle.style.fontSize =
                            (18 + Math.random() * 25) + "px";

                        celebration.appendChild(particle);
                    }

                    // BIRTHDAY MESSAGE
                    document.querySelector(".celebration-content").innerHTML += `
                        <h1>HAPPY BIRTHDAY MEGHA! 🎂</h1>
                        <h2>Let the celebration begin! ❤️</h2>
                        <p>Wishing you endless happiness and beautiful memories!</p>
                    `;

                    // OPEN HOMEPAGE AFTER CELEBRATION
                    setTimeout(function () {
                        window.location.replace("index.html");
                    }, 9000);

                });
        }

        // UPDATE COUNTDOWN
        function updateCountdown() {

            const difference = birthdayDate - new Date();

            if (difference <= 0) {

                if (daysElement) daysElement.textContent = "00";
                if (hoursElement) hoursElement.textContent = "00";
                if (minutesElement) minutesElement.textContent = "00";
                if (secondsElement) secondsElement.textContent = "00";

                clearInterval(countdownTimer);

                startBirthdayCelebration();

                return;
            }

            const days = Math.floor(
                difference / (1000 * 60 * 60 * 24)
            );

            const hours = Math.floor(
                (difference / (1000 * 60 * 60)) % 24
            );

            const minutes = Math.floor(
                (difference / (1000 * 60)) % 60
            );

            const seconds = Math.floor(
                (difference / 1000) % 60
            );

            if (daysElement) {
                daysElement.textContent = String(days).padStart(2, "0");
            }

            if (hoursElement) {
                hoursElement.textContent = String(hours).padStart(2, "0");
            }

            if (minutesElement) {
                minutesElement.textContent = String(minutes).padStart(2, "0");
            }

            if (secondsElement) {
                secondsElement.textContent = String(seconds).padStart(2, "0");
            }
        }

        // START COUNTDOWN
        updateCountdown();

        countdownTimer = setInterval(updateCountdown, 1000);

        return;
    }

});
