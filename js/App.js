const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 0;
let autoSlide;

const HOME_PRODUCTS = [
  {
    id: 1,
    name: "Smart Watch Pro",
    price: 100,
    image: "assets/images/watches.jpg"
  },
  {
    id: 2,
    name: "Backpack",
    price: 15,
    image: "assets/images/bag.jpeg"
  },
  {
    id: 3,
    name: "Airpods Pro",
    price: 80,
    image: "assets/images/airpods.jpeg"
  },
  {
    id: 4,
    name: "Air Force Jordan",
    price: 50,
    image: "assets/images/sneaker.jpg"
  },
  {
    id: 5,
    name: "Wireless Headphones",
    price: 150,
    image: "assets/images/headphones.jpeg"
  },
  {
    id: 6,
    name: "Hats",
    price: 10,
    image: "assets/images/hats.jpeg"
  },
  {
    id: 7,
    name: "iPhone 17",
    price: 1500,
    image: "assets/images/iphone17.jpeg"
  }
];



// Product ///
const productsBtn = document.querySelector(".products-btn");
const trendingProducts = document.getElementById("trendingProducts");

productsBtn.addEventListener("click", function (e) {
  e.preventDefault();

  trendingProducts.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

// Create pagination dots
slides.forEach((slide, index) => {
  const dot = document.createElement("button");

  dot.classList.add("dot");
  dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

  dot.addEventListener("click", () => {
    goToSlide(index);
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Go to a particular slide
function goToSlide(index) {
  currentIndex = index;

  slider.scrollTo({
    left: slides[index].offsetLeft,
    behavior: "smooth"
  });

  updateDots();
}

// Update active dot
function updateDots() {
  dots.forEach((dot, index) => {
    dot.classList.toggle(
      "active",
      index === currentIndex
    );
  });
}

// Next slide
function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  goToSlide(currentIndex);
}

// Previous slide
function prevSlide() {
  currentIndex =
    (currentIndex - 1 + slides.length) % slides.length;

  goToSlide(currentIndex);
}

// Arrow buttons
next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

// Autoplay
function startAutoSlide() {
  stopAutoSlide();

  autoSlide = setInterval(() => {
    nextSlide();
  }, 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlide);
}

// Pause on hover
const hero = document.querySelector(".hero-slider");

hero.addEventListener("mouseenter", stopAutoSlide);
hero.addEventListener("mouseleave", startAutoSlide);

// Update dots after manual swipe/scroll
slider.addEventListener("scroll", () => {
  const index = Math.round(
    slider.scrollLeft / slider.clientWidth
  );

  if (index >= 0 && index < slides.length) {
    currentIndex = index;
    updateDots();
  }
});

function addHomeProduct(id) {
  const product = HOME_PRODUCTS.find(
    p => Number(p.id) === Number(id)
  );

  if (!product) {
    console.error("Homepage product not found:", id);
    return;
  }

  const added = shopCxAddToCart(product);

  if (added) {
    openCart();
  }
}

// Start slider
updateDots();
startAutoSlide();