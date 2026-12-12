// Select Elements

const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const imageCounter = document.getElementById("imageCounter");
const captureBtn = document.getElementById("captureBtn");

let currentIndex = 0;


// Get Visible Images

function getVisibleImages() {
    return [...galleryItems].filter(item =>
        !item.classList.contains("hide")
    ).map(item => item.querySelector("img"));
}


// IMAGE FILTERS

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        // Filter Images

        galleryItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

    });

});


// OPEN LIGHTBOX

function openLightbox(index) {

    currentIndex = index;

    showImage();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}


// SHOW IMAGE

function showImage() {

    const images = getVisibleImages();

    if (images.length === 0) return;

    lightboxImage.src = images[currentIndex].src;

    lightboxImage.alt = images[currentIndex].alt;

    imageCounter.textContent =
        `${currentIndex + 1} / ${images.length}`;

}


// GALLERY IMAGE CLICK

galleryItems.forEach(item => {

    item.querySelector("img").addEventListener("click", () => {

        const images = getVisibleImages();

        const clickedImage = item.querySelector("img");

        currentIndex = images.indexOf(clickedImage);

        openLightbox(currentIndex);

    });

});


// NEXT IMAGE

function nextImage() {

    const images = getVisibleImages();

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();

}


// PREVIOUS IMAGE

function previousImage() {

    const images = getVisibleImages();

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();

}


// BUTTON EVENTS

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);


// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

}

closeBtn.addEventListener("click", closeLightbox);


// CLICK OUTSIDE IMAGE

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// CAPTURE BUTTON

captureBtn.addEventListener("click", () => {

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });

});