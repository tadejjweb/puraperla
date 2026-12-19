let answers = {};
let currentIndex = 0;
let loadingTimer = null;
let exitTimer = null;
let stageEl = null;
let welcomeCard = null;
let questionCards = [];
let activeCard = null;
let exitingCard = null;

// Updates the width and visibility of the top progress bar smoothly.
function updateProgressBar(percent) {
  const bar = document.getElementById("top-progress");
  const fill = document.getElementById("top-progress-fill");

  if (!bar || !fill) {
    return;
  }

  if (percent <= 0) {
    bar.classList.add("is-hidden");
    fill.style.width = "0%";
  } else {
    bar.classList.remove("is-hidden");
    requestAnimationFrame(() => {
      fill.style.width = `${percent}%`;
    });
  }
}

// Removes an exiting card's animation classes and cleans up temporary cards.
function clearExitingCard() {
  clearTimeout(exitTimer);
  if (!exitingCard) {
    return;
  }

  exitingCard.classList.remove("card-exiting", "card-out", "card-out-back");
  if (exitingCard.classList.contains("temp-card")) {
    exitingCard.remove();
  }
  exitingCard = null;
}

// Immediately shows the next card while smoothly animating the previous card out.
function showCard(nextCard, direction) {
  let outClass = "card-out";
  let inClass = "card-in";

  if (direction === "back") {
    outClass = "card-out-back";
    inClass = "card-in-back";
  }

  clearExitingCard();

  if (activeCard && activeCard !== nextCard) {
    exitingCard = activeCard;
    exitingCard.classList.remove("card-active", "card-in", "card-in-back");
    exitingCard.classList.add("card-exiting", outClass);

    exitTimer = setTimeout(() => {
      clearExitingCard();
    }, 200);
  }

  nextCard.classList.remove("card-exiting", "card-out", "card-out-back", "card-in", "card-in-back");
  void nextCard.offsetWidth;
  nextCard.classList.add("card-active", inClass);
  activeCard = nextCard;

  if (window.scrollY > 40) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Builds the welcome screen card once so it can be shown without delay.
function createWelcomeCard() {
  const section = document.createElement("section");
  section.className = "card";

  const heading = document.createElement("h2");
  heading.textContent = "Пронајдете ја вашата рутина за нега";

  const intro = document.createElement("p");
  intro.textContent =
    "Одговорете на неколку кратки прашања за вашата кожа и добијте предлог за рутина со производи од Pura Perla.";

  const startButton = document.createElement("button");
  startButton.type = "button";
  startButton.className = "btn-primary";
  startButton.textContent = "Започни";

  startButton.addEventListener("click", () => {
    answers = {};
    currentIndex = 0;
    resetQuestionCards();
    showQuestion("forward");
  });

  section.appendChild(heading);
  section.appendChild(intro);
  section.appendChild(startButton);
  return section;
}

// Builds one question card with all its options, error message, and navigation buttons.
function createQuestionCard(question, index) {
  const section = document.createElement("section");
  section.className = "card question-card";

  const progress = document.createElement("p");
  progress.className = "progress";
  progress.textContent = `Прашање ${index + 1} од ${QUESTIONS.length}`;

  const groupName = document.createElement("p");
  groupName.className = "group-name";
  groupName.textContent = question.group;

  const heading = document.createElement("h2");
  heading.textContent = question.text;

  section.appendChild(progress);
  section.appendChild(groupName);
  section.appendChild(heading);

  if (question.multiple) {
    const hint = document.createElement("p");
    hint.className = "question-hint";
    hint.textContent = "Можете да изберете повеќе опции.";
    section.appendChild(hint);
  }

  const optionsBox = document.createElement("div");
  optionsBox.className = "options";

  const errorEl = document.createElement("p");
  errorEl.className = "error-message";

  for (let i = 0; i < question.options.length; i = i + 1) {
    const option = question.options[i];
    const optionButton = document.createElement("button");
    optionButton.type = "button";
    optionButton.className = "btn-option";
    optionButton.textContent = option.label;

    optionButton.addEventListener("click", () => {
      handleOptionClick(question, option.value, optionButton, errorEl);
    });

    optionsBox.appendChild(optionButton);
  }

  const navBox = document.createElement("div");
  navBox.className = "nav-buttons";

  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "btn-secondary";
  backButton.textContent = "Назад";
  backButton.addEventListener("click", () => {
    goBack();
  });

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "btn-primary";
  nextButton.textContent = "Продолжи";
  nextButton.addEventListener("click", () => {
    goNext(question, errorEl);
  });

  navBox.appendChild(backButton);
  navBox.appendChild(nextButton);

  section.appendChild(optionsBox);
  section.appendChild(errorEl);
  section.appendChild(navBox);
  return section;
}

// Pre-renders the welcome card and all question cards into the page once on load.
function initQuiz() {
  const app = document.getElementById("app");
  app.textContent = "";

  stageEl = document.createElement("div");
  stageEl.className = "stage";

  welcomeCard = createWelcomeCard();
  stageEl.appendChild(welcomeCard);

  questionCards = [];
  for (let i = 0; i < QUESTIONS.length; i = i + 1) {
    const card = createQuestionCard(QUESTIONS[i], i);
    questionCards.push(card);
    stageEl.appendChild(card);
  }

  app.appendChild(stageEl);
}

// Clears selected styles and error text on all pre-rendered question cards.
function resetQuestionCards() {
  for (let i = 0; i < questionCards.length; i = i + 1) {
    const card = questionCards[i];
    const buttons = card.querySelectorAll(".btn-option");
    for (let j = 0; j < buttons.length; j = j + 1) {
      buttons[j].classList.remove("selected");
    }

    const errorEl = card.querySelector(".error-message");
    if (errorEl) {
      errorEl.textContent = "";
    }
  }
}

// Shows the pre-rendered welcome screen and resets the top progress bar.
function start(direction) {
  updateProgressBar(0);
  showCard(welcomeCard, direction);
}

// Shows the pre-rendered card for the current question and updates progress.
function showQuestion(direction) {
  const percent = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);
  updateProgressBar(percent);
  showCard(questionCards[currentIndex], direction);
}

// Saves a single-choice answer or toggles a multiple-choice answer.
function handleOptionClick(question, value, button, errorEl) {
  if (question.multiple) {
    const selected = answers[question.id] || [];

    if (selected.includes(value)) {
      answers[question.id] = selected.filter((item) => item !== value);
      button.classList.remove("selected");
    } else {
      selected.push(value);
      answers[question.id] = selected;
      button.classList.add("selected");
    }

    errorEl.textContent = "";
  } else {
    const allButtons = button.parentElement.querySelectorAll(".btn-option");
    for (let i = 0; i < allButtons.length; i = i + 1) {
      allButtons[i].classList.remove("selected");
    }
    button.classList.add("selected");
    errorEl.textContent = "";
    answers[question.id] = value;
    goNext(question, errorEl);
  }
}

// Validates the current answer, handles early stop, and moves forward.
function goNext(question, errorEl) {
  const currentAnswer = answers[question.id];

  if (question.multiple) {
    if (!currentAnswer || currentAnswer.length === 0) {
      errorEl.textContent = "Ве молиме изберете барем една опција.";
      return;
    }
  } else if (!currentAnswer) {
    errorEl.textContent = "Ве молиме изберете одговор.";
    return;
  }

  if (question.id === "skinType" && answers.skinType === "normal") {
    showLoading(answers);
    return;
  }

  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex = currentIndex + 1;
    showQuestion("forward");
  } else {
    showLoading(answers);
  }
}

// Moves to the previous question while keeping saved answers.
function goBack() {
  if (currentIndex > 0) {
    currentIndex = currentIndex - 1;
    showQuestion("back");
  } else {
    start("back");
  }
}

// Turns the answers object into true/false flags matching FLAGS in rules.js.
function getFlags(answers) {
  const problems = answers.problems || [];

  return {
    oily: answers.skinType === "oily",
    dry: answers.skinType === "dry",
    tight: answers.afterWash === "tight" || answers.afterWash === "partly-tight",
    sensitive: answers.sensitivity === "often" || answers.sensitivity === "very",
    pores: problems.includes("pores"),
    peeling: problems.includes("dry-peeling"),
    spots: problems.includes("pigment-spots") || problems.includes("acne-marks"),
    blackheads: Boolean(answers.blackheads) && answers.blackheads !== "no",
    acneRed: answers.acne === "red",
    acneWhiteOrNone: answers.acne === "white" || answers.acne === "none",
    anyAcne: problems.includes("acne") || (Boolean(answers.acne) && answers.acne !== "none"),
    under14: answers.age === "under-14",
    over20: Boolean(answers.age) && answers.age !== "under-14" && answers.age !== "14-20",
    shortRoutine: answers.routineTime === "2-3-min",
    longRoutine: answers.routineTime === "10-min"
  };
}

// Turns a routine set into { id, products, missing } with full product objects.
function formatRoutine(routineSet) {
  const products = routineSet.products.map((productId) =>
    PRODUCTS.find((product) => product.id === productId)
  );

  return {
    id: routineSet.id || "basic",
    products: products,
    missing: routineSet.missing || []
  };
}

// Picks the matching routine set for the customer's answers, or Basic routine.
function getRoutine(answers) {
  if (answers.skinType === "normal") {
    return formatRoutine(BASIC_ROUTINE);
  }

  const flags = getFlags(answers);

  const matchedSet = ROUTINE_SETS.find((set) => {
    const hasAllNeeds = set.needs.every((flag) => flags[flag]);
    const hasForbidden = set.mustNot.some((flag) => flags[flag]);
    return hasAllNeeds && !hasForbidden;
  });

  const chosenSet = matchedSet || BASIC_ROUTINE;
  return formatRoutine(chosenSet);
}

// Returns the skincare step order, Macedonian label, and short reason for a product.
function getProductStep(product) {
  const size = (product.size || "").toLowerCase();
  const name = (product.name || "").toLowerCase();

  if (name.includes("отстранувач на шминка")) {
    return {
      order: 1,
      label: "Чистење",
      reason: "Прво се отстрануваат шминката и нечистотиите пред миење."
    };
  }
  if (size.includes("soap") || product.collection === "Сапуни") {
    return {
      order: 2,
      label: "Чистење",
      reason: "Ја чисти кожата за следните производи полесно да делуваат."
    };
  }
  if (size.includes("scrub")) {
    return {
      order: 3,
      label: "Пилинг",
      reason: "На чиста кожа нежно ги отстранува површинските нечистотии."
    };
  }
  if (size.includes("mask")) {
    return {
      order: 4,
      label: "Маска",
      reason: "Длабински ја чисти и негува кожата пред серумот."
    };
  }
  if (size.includes("serum")) {
    return {
      order: 5,
      label: "Серум",
      reason: "Се нанесува на чиста кожа за брзо впивање."
    };
  }
  if (size.includes("cream")) {
    return {
      order: 6,
      label: "Крема",
      reason: "Се нанесува на крај за да ја задржи хидратацијата."
    };
  }
  return {
    order: 7,
    label: "Нега",
    reason: "Дополнителен чекор за завршна нега на кожата."
  };
}

// Sorts routine products into skincare step order without changing the original list.
function sortRoutineProducts(products) {
  return products
    .filter((product) => Boolean(product))
    .slice()
    .sort((a, b) => getProductStep(a).order - getProductStep(b).order);
}

// Builds one numbered product card with image, step label, reason, name, collection, price, stock status, and shop link.
function createProductCard(product, stepNumber, step) {
  const card = document.createElement("article");
  card.className = "product-card";

  if (product.image) {
    const imageWrap = document.createElement("div");
    imageWrap.className = "product-image-wrap";

    const img = document.createElement("img");
    img.className = "product-image";
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      imageWrap.style.display = "none";
    });

    imageWrap.appendChild(img);
    card.appendChild(imageWrap);
  }

  const body = document.createElement("div");
  body.className = "product-body";

  const stepBadge = document.createElement("p");
  stepBadge.className = "step-badge";
  stepBadge.textContent = `Чекор ${stepNumber} • ${step.label}`;
  body.appendChild(stepBadge);

  const stepReason = document.createElement("p");
  stepReason.className = "step-reason";
  stepReason.textContent = step.reason;
  body.appendChild(stepReason);

  const name = document.createElement("h3");
  name.textContent = product.name;
  body.appendChild(name);

  const collection = document.createElement("p");
  collection.className = "product-collection";
  collection.textContent = `Колекција: ${product.collection}`;
  body.appendChild(collection);

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = `Ориентациона цена: ${product.price} ден`;
  body.appendChild(price);

  if (!product.inStock) {
    const stockLabel = document.createElement("p");
    stockLabel.className = "out-of-stock";
    stockLabel.textContent = "Моментално нема на залиха";
    body.appendChild(stockLabel);
  }

  const link = document.createElement("a");
  link.className = "product-link";
  link.href = product.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Види на puraperla.mk";
  body.appendChild(link);

  card.appendChild(body);
  return card;
}

// Shows a short loading screen before displaying the recommended routine.
function showLoading(answers) {
  updateProgressBar(100);

  const section = document.createElement("section");
  section.className = "card loading-card temp-card";

  const loadingBar = document.createElement("div");
  loadingBar.className = "loading-bar";
  loadingBar.setAttribute("aria-hidden", "true");

  const loadingFill = document.createElement("div");
  loadingFill.className = "loading-bar-fill";
  loadingBar.appendChild(loadingFill);

  const heading = document.createElement("h2");
  heading.textContent = "Ја подготвуваме вашата рутина...";

  const text = document.createElement("p");
  text.textContent = "Ги избираме најсоодветните производи од Pura Perla за вашата кожа.";

  section.appendChild(loadingBar);
  section.appendChild(heading);
  section.appendChild(text);
  stageEl.appendChild(section);
  showCard(section, "forward");

  clearTimeout(loadingTimer);
  loadingTimer = setTimeout(() => {
    showResult(answers);
  }, 2000);
}

// Clears saved answers and returns to the welcome screen.
function restartQuiz() {
  clearTimeout(loadingTimer);
  answers = {};
  currentIndex = 0;
  resetQuestionCards();
  start("back");
}

// Shows the recommended routine, missing items note, disclaimer, and Start again button.
function showResult(answers) {
  updateProgressBar(100);
  const routine = getRoutine(answers);

  const section = document.createElement("section");
  section.className = "card result-card temp-card";

  const heading = document.createElement("h2");
  heading.textContent = "Вашата предложена рутина";
  section.appendChild(heading);

  const productList = document.createElement("div");
  productList.className = "product-list";

  const orderedProducts = sortRoutineProducts(routine.products);

  for (let i = 0; i < orderedProducts.length; i = i + 1) {
    const product = orderedProducts[i];
    const step = getProductStep(product);
    productList.appendChild(createProductCard(product, i + 1, step));
  }

  section.appendChild(productList);

  if (routine.missing.length > 0) {
    const missingNote = document.createElement("p");
    missingNote.className = "missing-note";
    missingNote.textContent = `Напомена – недостасува во продавницата: ${routine.missing.join(", ")}`;
    section.appendChild(missingNote);
  }

  const disclaimer = document.createElement("p");
  disclaimer.className = "disclaimer";
  disclaimer.textContent =
    "Овој советник дава општи предлози за нега, не медицински совет. За проблеми со кожата, консултирајте дерматолог.";
  section.appendChild(disclaimer);

  const restartButton = document.createElement("button");
  restartButton.type = "button";
  restartButton.className = "btn-primary";
  restartButton.textContent = "Почни одново";
  restartButton.addEventListener("click", () => {
    restartQuiz();
  });
  section.appendChild(restartButton);

  stageEl.appendChild(section);
  showCard(section, "forward");
}

initQuiz();
start("forward");
