const cases = [
  {
    id: "recognition1",
    title: "recognition1",
    intent: "recognition",
    image: "assets/cases/recognition1.png"
  },
  {
    id: "counting1",
    title: "counting1",
    intent: "counting",
    image: "assets/cases/counting1.png"
  },
  {
    id: "measurement1",
    title: "measurement1",
    intent: "measurement",
    image: "assets/cases/measurement1.png"
  },
  {
    id: "measurement2",
    title: "measurement2",
    intent: "measurement",
    image: "assets/cases/measurement2.png"
  },
  {
    id: "detection1",
    title: "detection1",
    intent: "detection",
    image: "assets/cases/detection1.png"
  },
  {
    id: "recognition2",
    title: "recognition2",
    intent: "recognition",
    image: "assets/cases/recognition2.png"
  },
  {
    id: "recognition3",
    title: "recognition3",
    intent: "recognition",
    image: "assets/cases/recognition3.png"
  },
  {
    id: "ocr1",
    title: "ocr1",
    intent: "ocr",
    image: "assets/cases/ocr1.png"
  }
];

const caseGrid = document.querySelector("#case-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const modal = document.querySelector("#image-modal");
const modalImage = document.querySelector("#modal-image");
const modalClose = document.querySelector("#modal-close");

function renderCases(filter = "all") {
  const visibleCases = filter === "all"
    ? cases
    : cases.filter((item) => item.intent === filter);

  caseGrid.innerHTML = visibleCases.map((item) => `
    <article class="case-card" data-intent="${item.intent}">
      <button type="button" data-image="${item.image}" data-title="${item.title}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
      </button>
    </article>
  `).join("");

  document.querySelectorAll(".case-card button").forEach((button) => {
    button.addEventListener("click", () => {
      modalImage.src = button.dataset.image;
      modalImage.alt = button.dataset.title;
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        window.open(button.dataset.image, "_blank");
      }
    });
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderCases(button.dataset.filter);
  });
});

modalClose.addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.open) modal.close();
});

renderCases();
