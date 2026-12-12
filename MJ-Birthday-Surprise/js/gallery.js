
/* =================================
   MJ BIRTHDAY - GALLERY JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const galleryImages = document.querySelectorAll(".gallery-image img");

    // Add click interaction to gallery images
    galleryImages.forEach(function (image) {

        image.style.cursor = "pointer";

        image.addEventListener("click", function () {
            openImageViewer(image.src, image.alt);
        });

    });

    // Create image viewer
    function openImageViewer(imageSrc, imageAlt) {

        const viewer = document.createElement("div");

        viewer.classList.add("image-viewer");

        viewer.innerHTML = `
            <span class="close-viewer">&times;</span>
            <img src="${imageSrc}" alt="${imageAlt}">
        `;

        document.body.appendChild(viewer);

        // Close button
        viewer.querySelector(".close-viewer").addEventListener("click", function () {
            viewer.remove();
        });

        // Close when clicking outside the image
        viewer.addEventListener("click", function (event) {
            if (event.target === viewer) {
                viewer.remove();
            }
        });

        // Close using Escape key
        document.addEventListener("keydown", function closeOnEscape(event) {

            if (event.key === "Escape") {
                viewer.remove();
                document.removeEventListener("keydown", closeOnEscape);
            }

        });

    }

});
