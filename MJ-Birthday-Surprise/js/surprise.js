
/* =================================
   MJ BIRTHDAY - SURPRISE JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", function () {

    // BIRTHDAY DATE: 15 NOVEMBER 2026, 12:00 AM
    const birthdayDate = new Date(2026, 10, 1, 2, 1, 0);

    // EPIC BIRTHDAY SURPRISE
    const revealButton = document.getElementById("revealButton");
    const hiddenSurprise = document.getElementById("hiddenSurprise");
    const confettiContainer = document.getElementById("confettiContainer");

    if (revealButton && hiddenSurprise) {

        revealButton.addEventListener("click", function () {

            hiddenSurprise.classList.add("show");
            revealButton.style.display = "none";

            // Launch confetti celebration
            if (confettiContainer) {

                const confettiSymbols = ["🎉", "✨", "💖", "🎊", "⭐", "💗", "🥳"];

                for (let i = 0; i < 150; i++) {

                    const confetti = document.createElement("span");

                    confetti.classList.add("confetti-piece");
                    confetti.textContent = confettiSymbols[
                        Math.floor(Math.random() * confettiSymbols.length)
                    ];

                    confetti.style.left = Math.random() * 100 + "%";
                    confetti.style.animationDelay = Math.random() * 2 + "s";
                    confetti.style.fontSize = (16 + Math.random() * 22) + "px";

                    confettiContainer.appendChild(confetti);

                    setTimeout(function () {
                        confetti.remove();
                    }, 5000);
                }
            }

            // Scroll to the revealed surprise
            setTimeout(function () {
                hiddenSurprise.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 4000);

        });
    }

    // BIRTHDAY MUSIC
    const birthdayMusic = document.getElementById("birthdayMusic");
    const playMusicButton = document.getElementById("playMusicButton");

    if (birthdayMusic && playMusicButton) {

        let musicStarted = false;

        function playBirthdayMusic() {

            if (new Date() < birthdayDate || musicStarted) {
                return;
            }

            birthdayMusic.play().then(function () {

                musicStarted = true;
                playMusicButton.innerHTML =
                    "<span>♫</span> Music Is Playing ❤️";

            }).catch(function () {

                playMusicButton.innerHTML =
                    "<span>♫</span> Play Our Song";

            });
        }

        // Try automatic playback after the birthday unlocks
        if (new Date() >= birthdayDate) {
            playBirthdayMusic();
        }

        // If the page is already open at midnight
        document.addEventListener("birthdayUnlocked", function () {
            playBirthdayMusic();
        });

        // Manual playback if browser blocks autoplay
        playMusicButton.addEventListener("click", function () {

            if (new Date() < birthdayDate) {
                playMusicButton.innerHTML =
                    "<span>♫</span> Available on Birthday 🎂";
                return;
            }

            birthdayMusic.play().then(function () {

                musicStarted = true;
                playMusicButton.innerHTML =
                    "<span>♫</span> Music Is Playing ❤️";

            }).catch(function () {

                playMusicButton.innerHTML =
                    "<span>♫</span> Tap To Try Again";

            });

        });

    }

});
