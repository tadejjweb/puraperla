const HERO_PRODUCT_ID = 1;
const HERO_PRODUCT_IMAGE = "hero-product.png";
const HERO_PRODUCT_WIDTH = 179;
const HERO_PRODUCT_HEIGHT = 511;
const HERO_DECORATIONS = [
  { src: "hero-lemon.png", className: "hero-fruit hero-fruit-lemon-top", width: 420, height: 372 },
  { src: "hero-lime.png", className: "hero-fruit hero-fruit-lime-right", width: 420, height: 420 },
  { src: "hero-lime.png", className: "hero-fruit hero-fruit-lime-left", width: 420, height: 420 },
  { src: "hero-lemon.png", className: "hero-fruit hero-fruit-lemon-bottom", width: 420, height: 372 }
];
const LOGO_IMAGE = "logo-puraperla.png";
const LOGO_WIDTH = 601;
const LOGO_HEIGHT = 177;
const LOGO_LETTERS = [
  { left: 0, right: 88.69 },
  { left: 11.31, right: 78.2 },
  { left: 21.8, right: 68.22 },
  { left: 31.78, right: 52.08 },
  { left: 47.92, right: 38.6 },
  { left: 61.4, right: 31.61 },
  { left: 68.39, right: 21.3 },
  { left: 78.7, right: 14.31 },
  { left: 85.69, right: 0 }
];

let answers = {};
let currentIndex = 0;
let loadingTimer = null;
let stageEl = null;
let welcomeCard = null;
let questionCards = [];
let activeCard = null;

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

// Hides the current card immediately and shows the next card without overlap.
function showCard(nextCard, direction) {
  let inClass = "card-in";

  if (direction === "back") {
    inClass = "card-in-back";
  }

  const hadActiveCard = Boolean(activeCard && activeCard !== nextCard);

  if (hadActiveCard) {
    activeCard.classList.remove("card-active", "card-in", "card-in-back");
    if (activeCard.classList.contains("temp-card")) {
      activeCard.remove();
    }
  }

  nextCard.classList.remove("card-in", "card-in-back");
  if (hadActiveCard && direction !== "none") {
    nextCard.classList.add("card-active", inClass);
  } else {
    nextCard.classList.add("card-active");
  }
  activeCard = nextCard;

  if (window.scrollY > 40) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Builds the floating PNG product image shown on the Arctic tundra in the hero screen.
function createHeroProduct(product) {
  const link = document.createElement("a");
  link.className = "hero-product-link";
  link.href = product.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = product.name;
  link.setAttribute("aria-label", `${product.name} – Види на puraperla.mk`);

  const bottleWrap = document.createElement("span");
  bottleWrap.className = "hero-bounce-product";

  const img = document.createElement("img");
  img.className = "hero-product-png";
  img.src = HERO_PRODUCT_IMAGE;
  img.alt = product.name;
  img.width = HERO_PRODUCT_WIDTH;
  img.height = HERO_PRODUCT_HEIGHT;
  img.decoding = "sync";
  img.fetchPriority = "high";
  img.addEventListener("error", () => {
    link.style.display = "none";
  });
  bottleWrap.appendChild(img);

  const shadowWrap = document.createElement("span");
  shadowWrap.className = "hero-bounce-shadow";
  shadowWrap.setAttribute("aria-hidden", "true");

  const shadow = document.createElement("span");
  shadow.className = "hero-product-shadow";
  shadowWrap.appendChild(shadow);

  link.appendChild(bottleWrap);
  link.appendChild(shadowWrap);
  return link;
}

// Builds the decorative circular ring placed behind the hero serum bottle.
function createHeroRing() {
  const wrap = document.createElement("span");
  wrap.className = "hero-bounce-ring";
  wrap.setAttribute("aria-hidden", "true");

  const ring = document.createElement("span");
  ring.className = "hero-product-ring";
  wrap.appendChild(ring);
  return wrap;
}

// Builds the decorative lemon and lime images arranged around the hero bottle.
function createHeroFruits() {
  const fruits = [];

  for (let i = 0; i < HERO_DECORATIONS.length; i = i + 1) {
    const item = HERO_DECORATIONS[i];
    const wrap = document.createElement("span");
    wrap.className = `hero-bounce-fruit hero-bounce-fruit-${i + 1}`;
    wrap.setAttribute("aria-hidden", "true");

    const img = document.createElement("img");
    img.className = item.className;
    img.src = item.src;
    img.alt = "";
    img.width = item.width;
    img.height = item.height;
    img.decoding = "sync";
    img.addEventListener("error", () => {
      wrap.style.display = "none";
    });

    wrap.appendChild(img);
    fruits.push(wrap);
  }

  return fruits;
}

// Groups the ring, citrus fruits, and clickable product bottle into one hero scene.
function createHeroShowcase(product) {
  const scene = document.createElement("div");
  scene.className = "hero-product-scene";

  scene.appendChild(createHeroRing());

  const fruits = createHeroFruits();
  for (let i = 0; i < fruits.length; i = i + 1) {
    scene.appendChild(fruits[i]);
  }

  scene.appendChild(createHeroProduct(product));
  return scene;
}

// Builds the hero welcome screen once so it can be shown without delay.
function createWelcomeCard() {
  const section = document.createElement("section");
  section.className = "card hero-card";

  const content = document.createElement("div");
  content.className = "hero-content";

  const textBox = document.createElement("div");
  textBox.className = "hero-text";

  const eyebrow = document.createElement("p");
  eyebrow.className = "hero-eyebrow";
  eyebrow.textContent = "Советник за нега на кожа";

  const heading = document.createElement("h1");
  heading.className = "hero-title";
  heading.textContent = "Пронајдете ја вашата рутина за нега";

  const intro = document.createElement("p");
  intro.className = "hero-intro";
  intro.textContent =
    "Одговорете на неколку кратки прашања за вашата кожа и добијте предлог за рутина со природни производи од Pura Perla.";

  const startButton = document.createElement("button");
  startButton.type = "button";
  startButton.className = "btn-primary hero-cta";

  const buttonLabel = document.createElement("span");
  buttonLabel.textContent = "Започни го тестот";

  const buttonArrow = document.createElement("span");
  buttonArrow.className = "hero-cta-arrow";
  buttonArrow.setAttribute("aria-hidden", "true");
  buttonArrow.textContent = "→";

  startButton.appendChild(buttonLabel);
  startButton.appendChild(buttonArrow);

  startButton.addEventListener("click", () => {
    answers = {};
    currentIndex = 0;
    resetQuestionCards();
    showQuestion("forward");
  });

  textBox.appendChild(eyebrow);
  textBox.appendChild(heading);
  textBox.appendChild(intro);
  textBox.appendChild(startButton);
  content.appendChild(textBox);

  const featuredProduct = PRODUCTS.find((product) => product.id === HERO_PRODUCT_ID);
  if (featuredProduct) {
    const productWrap = document.createElement("div");
    productWrap.className = "hero-product";
    productWrap.appendChild(createHeroShowcase(featuredProduct));
    content.appendChild(productWrap);
  }

  section.appendChild(content);
  return section;
}

// Builds one question card with all its options, error message, and navigation buttons.
function createQuestionCard(question, index) {
  const section = document.createElement("section");
  section.className = "card question-card";

  const progress = document.createElement("p");
  progress.className = "progress";
  progress.textContent = `Прашање ${index + 1} од ${QUESTIONS.length}`;

  const heading = document.createElement("h2");
  heading.textContent = question.text;

  section.appendChild(progress);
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
    img.decoding = "async";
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

// Preloads product images during the loading screen so the result page renders smoothly.
function preloadRoutineImages(routine) {
  const products = routine.products || [];

  for (let i = 0; i < products.length; i = i + 1) {
    const product = products[i];
    if (product && product.image) {
      const img = new Image();
      img.src = product.image;
    }
  }
}

// Builds the animated Pura Perla logo where each letter bounces one by one.
function createBouncingLogo() {
  const wrap = document.createElement("div");
  wrap.className = "bouncing-logo";
  wrap.setAttribute("aria-hidden", "true");

  for (let i = 0; i < LOGO_LETTERS.length; i = i + 1) {
    const slice = LOGO_LETTERS[i];
    const slot = document.createElement("span");
    slot.className = "bouncing-logo-slot";
    slot.style.animationDelay = `${(i * 0.11).toFixed(2)}s`;

    const letter = document.createElement("img");
    letter.className = "bouncing-logo-layer";
    letter.src = LOGO_IMAGE;
    letter.alt = "";
    letter.width = LOGO_WIDTH;
    letter.height = LOGO_HEIGHT;
    letter.decoding = "sync";
    letter.style.clipPath = `inset(0% ${slice.right}% 35% ${slice.left}%)`;

    slot.appendChild(letter);
    wrap.appendChild(slot);
  }

  const subtitle = document.createElement("img");
  subtitle.className = "bouncing-logo-layer bouncing-logo-sub";
  subtitle.src = LOGO_IMAGE;
  subtitle.alt = "";
  subtitle.width = LOGO_WIDTH;
  subtitle.height = LOGO_HEIGHT;
  subtitle.decoding = "sync";
  wrap.appendChild(subtitle);

  return wrap;
}

// Builds three animated bouncing dots shown below the loading logo.
function createLoadingDots() {
  const wrap = document.createElement("div");
  wrap.className = "loading-dots";
  wrap.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 3; i = i + 1) {
    const dot = document.createElement("span");
    dot.className = "loading-dot";
    dot.style.animationDelay = `${(i * 0.16).toFixed(2)}s`;
    wrap.appendChild(dot);
  }

  return wrap;
}

// Shows the bouncing logo overlay when the page opens, then fades it out smoothly.
function initPageLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) {
    return;
  }

  loader.appendChild(createBouncingLogo());
  loader.appendChild(createLoadingDots());

  let minTimeDone = false;
  let pageLoaded = document.readyState === "complete";
  let isHidden = false;

  function hideLoaderIfReady() {
    if (isHidden || !minTimeDone || !pageLoaded) {
      return;
    }

    isHidden = true;
    loader.classList.add("is-hidden");
    setTimeout(() => {
      loader.remove();
    }, 400);
  }

  setTimeout(() => {
    minTimeDone = true;
    hideLoaderIfReady();
  }, 1900);

  if (!pageLoaded) {
    window.addEventListener("load", () => {
      pageLoaded = true;
      hideLoaderIfReady();
    });

    setTimeout(() => {
      pageLoaded = true;
      hideLoaderIfReady();
    }, 2500);
  }
}

// Shows a short loading screen before displaying the recommended routine.
function showLoading(answers) {
  updateProgressBar(100);
  preloadRoutineImages(getRoutine(answers));

  const section = document.createElement("section");
  section.className = "card loading-card temp-card";

  const logo = createBouncingLogo();
  const dots = createLoadingDots();

  const heading = document.createElement("h2");
  heading.textContent = "Ја подготвуваме вашата рутина...";

  const text = document.createElement("p");
  text.textContent = "Ги избираме најсоодветните производи од Pura Perla за вашата кожа.";

  section.appendChild(logo);
  section.appendChild(dots);
  section.appendChild(heading);
  section.appendChild(text);
  stageEl.appendChild(section);
  showCard(section, "forward");

  clearTimeout(loadingTimer);
  loadingTimer = setTimeout(() => {
    showResult(answers);
  }, 2200);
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

// Switches the page between light mode and dark night mode.
function setTheme(isDark) {
  document.documentElement.classList.toggle("dark-theme", isDark);

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.checked = isDark;
  }
}

// Connects the header light/dark slider to switch themes on change.
function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) {
    return;
  }

  toggle.addEventListener("change", () => {
    setTheme(toggle.checked);
  });
}

initPageLoader();
initThemeToggle();
initQuiz();
start("none");
