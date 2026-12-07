const slides = [
  {
    image: "https://picsum.photos/id/1011/600/400",
    title: "Команда",
    text: "Ми беремо на себе відповідальність та завжди гарантуємо якісний результат.",
  },
  {
    image: "https://picsum.photos/id/1015/600/400",
    title: "Досвід",
    text: "Багаторічний досвід дозволяє вирішувати складні задачі.",
  },
  {
    image: "https://picsum.photos/id/1025/600/400",
    title: "Підтримка",
    text: "Завжди допоможемо нашим клієнтам.",
  },
  {
    image: "https://picsum.photos/id/1035/600/400",
    title: "Результат",
    text: "Працюємо на результат і довіру клієнта.",
  },
];

let currentSlide = 0;

const slideImage = document.getElementById("slideImage");
const slideTitle = document.getElementById("slideTitle");
const slideText = document.getElementById("slideText");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const dotsContainer = document.getElementById("dots");

function renderDots() {
  dotsContainer.innerHTML = "";

  slides.forEach((slide, index) => {
    const dot = document.createElement("div");

    dot.classList.add("dot");

    if (index === currentSlide) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
      currentSlide = index;
      renderSlide();
    });

    dotsContainer.appendChild(dot);
  });
}

function renderSlide() {
  slideImage.src = slides[currentSlide].image;

  slideTitle.textContent = slides[currentSlide].title;

  slideText.textContent = slides[currentSlide].text;

  prevBtn.style.visibility = currentSlide === 0 ? "hidden" : "visible";

  nextBtn.style.visibility =
    currentSlide === slides.length - 1 ? "hidden" : "visible";

  renderDots();
}

nextBtn.addEventListener("click", () => {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    renderSlide();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentSlide > 0) {
    currentSlide--;
    renderSlide();
  }
});

renderSlide();
