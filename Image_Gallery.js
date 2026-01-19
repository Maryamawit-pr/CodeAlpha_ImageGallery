//Year update
document.getElementById('year').textContent = new Date().getFullYear();

const images = [
  {
    id: 1,
    src: "./images/Mountain_Landscape.png",
    title: "Mountain Landscape",
    category: "nature",
  },
  { id: 2, src: "./images/City.png", title: "City Skyline", category: "city" },
  {
    id: 3,
    src: "./images/Lion.png",
    title: "Lion in the Wild",
    category: "animals",
  },
  {
    id: 4,
    src: "./images/Lights.jpg",
    title: "Northern Lights",
    category: "nature",
  },
  {
    id: 5,
    src: "./images/Hotels.png",
    title: "Luxury Hotel",
    category: "travel",
  },
  {
    id: 6,
    src: "./images/Dessert-cakes-fruit.jpg",
    title: "Dessert Cakes",
    category: "food",
  },
  {
    id: 7,
    src: "./images/New_York.png",
    title: "New York City",
    category: "city",
  },
  { id: 8, src: "./images/Dog.jpg", title: "Samoyed Dog", category: "animals" },
  { id: 9, src: "./images/Road.jpg", title: "Road Trip", category: "travel" },
  {
    id: 10,
    src: "./images/Red_Panda.jpg",
    title: "Red Panda",
    category: "animals",
  },
  {
    id: 11,
    src: "./images/City_View.png",
    title: "City View",
    category: "city",
  },
  {
    id: 12,
    src: "./images/Ocean.png",
    title: "Ocean Flow",
    category: "nature",
  },
  { id: 13, src: "./images/Cat.png", title: "Fluffy Cat", category: "animals" },
  {
    id: 14,
    src: "./images/Burger.png",
    title: "Delicious Burger",
    category: "food",
  },
  {
    id: 15,
    src: "./images/Forest.jpg",
    title: "Misty Forest",
    category: "nature",
  },
];


const gallery = document.querySelector(".gallery");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxCaption = document.querySelector(".lightbox-caption");
const closeBtn = document.querySelector(".close-btn");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let currentImageIndex = 0;
let filteredImages = [...images];


function initGallery() {
  gallery.innerHTML = "";
  filteredImages.forEach((image, index) => {
    const galleryItem = document.createElement("div");
    galleryItem.className = `gallery-item ${image.category}`;
    galleryItem.dataset.index = index;

    galleryItem.innerHTML = `
                    <img src="${image.src}" alt="${image.title}" class="gallery-img">
                    <div class="image-caption">
                        <h3>${image.title}</h3>
                        <span class="image-category">${image.category}</span>
                    </div>
                `;

    galleryItem.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(galleryItem);
  });
}


function filterImages(category) {
  if (category === "all") {
    filteredImages = [...images];
  } else {
    filteredImages = images.filter((image) => image.category === category);
  }

  currentImageIndex = 0;
  initGallery();
}


function openLightbox(index) {
  currentImageIndex = index;
  updateLightbox();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}


function updateLightbox() {
  const image = filteredImages[currentImageIndex];
  lightboxImg.src = image.src;
  lightboxImg.alt = image.title;
  lightboxCaption.textContent = image.title;
}


function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
}


function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
  updateLightbox();
}


function prevImage() {
  currentImageIndex =
    (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
  updateLightbox();
}


filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    
    const filter = button.dataset.filter;
    filterImages(filter);
  });
});


closeBtn.addEventListener("click", closeLightbox);
prevBtn.addEventListener("click", prevImage);
nextBtn.addEventListener("click", nextImage);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});


document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;

  if (e.key === "Escape") {
    closeLightbox();
  } else if (e.key === "ArrowLeft") {
    prevImage();
  } else if (e.key === "ArrowRight") {
    nextImage();
  }
});


document.addEventListener("DOMContentLoaded", () => {
  initGallery();
});
