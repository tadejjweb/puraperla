const HERO_PRODUCTS = [
  {
    id: 24,
    src: "hero-product.png",
    width: 175,
    height: 823,
    linkClass: "hero-product-link hero-product-primary",
    imageClass: "hero-product-png hero-product-png-primary"
  },
  {
    id: 14,
    src: "hero-product-2.png",
    width: 573,
    height: 771,
    linkClass: "hero-product-link hero-product-secondary",
    imageClass: "hero-product-png hero-product-png-secondary"
  }
];
const HERO_DECORATIONS = [
  { src: "hero-coconut-half.png", className: "hero-coconut hero-coconut-half-top", width: 420, height: 405 },
  { src: "hero-coconut-whole.png", className: "hero-coconut hero-coconut-whole-right", width: 416, height: 420 },
  { src: "hero-coconut-whole.png", className: "hero-coconut hero-coconut-whole-left", width: 416, height: 420 },
  { src: "hero-coconut-half.png", className: "hero-coconut hero-coconut-half-bottom", width: 420, height: 405 }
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

const SVG_NS = "http://www.w3.org/2000/svg";

const SKIN_PROFILE_LABELS = {
  skinType: {
    normal: "Нормална",
    dry: "Сува",
    oily: "Масна",
    combination: "Комбинирана",
    unsure: "Не е одреден"
  },
  sensitivity: {
    "not-sensitive": "Ниска",
    sometimes: "Умерена",
    often: "Висока",
    very: "Многу висока"
  },
  priority: {
    prevention: "Превенција и здрава кожа",
    hydration: "Хидратација",
    "acne-control": "Контрола на акни",
    "anti-age": "Анти-ејџ нега",
    brightening: "Изедначување на тенот",
    calming: "Смирување на кожата"
  },
  goal: {
    hydrated: "Хидратација",
    "fewer-blemishes": "Помалку неправилности",
    "less-oily": "Помалку мрсна кожа",
    smoother: "Помазна и поеластична кожа",
    "even-tone": "Порамномерен тен",
    fresher: "Свежина и сјај"
  },
  routineTime: {
    "2-3-min": "2–3 минути",
    "5-min": "5 минути",
    "10-min": "10+ минути"
  }
};

// Key ingredients and usage timing taken from products.js descriptions.
const PRODUCT_DETAILS = {
  1: {
    usage: { morning: true, evening: true, note: "" },
    ingredients: ["Јојоба масло", "Невен", "Дива ружа", "Витамин Е", "Витамин А", "Лаванда"]
  },
  2: {
    usage: { morning: true, evening: true, note: "" },
    ingredients: ["Арганово масло", "Ноќна јаглика", "Чајно дрво", "Лаванда", "Витамин А и Е"]
  },
  3: {
    usage: { morning: true, evening: false, note: "" },
    ingredients: ["Витамин Ц (5%)", "SkinWhite Herb", "Витамин Е", "Сквалеин", "Хијалуронска киселина"]
  },
  4: {
    usage: { morning: true, evening: true, note: "" },
    ingredients: ["Витамин Ц", "Витамин Е", "Јојоба масло", "Сквалеин", "Природни аминокиселини"]
  },
  14: {
    usage: { morning: false, evening: true, note: "1–2 пати неделно" },
    ingredients: ["Зелена глина", "Алое вера гел", "Масло од авокадо", "Бадем", "Рицинус"]
  },
  15: {
    usage: { morning: false, evening: true, note: "1–2 пати неделно" },
    ingredients: ["Зелена глина", "Камилица", "Авокадо", "Маслиново масло", "Лаванда", "Чајно дрво"]
  },
  16: {
    usage: { morning: false, evening: true, note: "1–2 пати неделно" },
    ingredients: ["Бела глина (Каолин)", "Масло од авокадо"]
  },
  17: {
    usage: { morning: false, evening: true, note: "1–2 пати неделно" },
    ingredients: ["Бела глина (Каолин)", "Авокадо", "Маслиново масло", "Камилица", "Лаванда"]
  },
  21: {
    usage: { morning: true, evening: true, note: "" },
    ingredients: ["Активен јаглен", "Чајно дрво", "Растителни масла и путери"]
  },
  23: {
    usage: { morning: true, evening: true, note: "" },
    ingredients: ["Нијацинамид (10%)", "Хијалуронска киселина", "Зелен чај", "Салицил врба"]
  },
  24: {
    usage: { morning: true, evening: true, note: "" },
    ingredients: ["Хијалуронска киселина", "Краставица", "Женшен", "Гинко билоба"]
  },
  39: {
    usage: { morning: false, evening: true, note: "" },
    ingredients: ["Растителни масла и путери", "Протеин од пченица", "Екстракт од краставица"]
  }
};

let answers = {};
let currentIndex = 0;
let loadingTimer = null;
let hasQuizProgress = false;
let stageEl = null;
let welcomeCard = null;
let questionCards = [];
let activeCard = null;

// Builds a minimalist inline SVG icon without using innerHTML.
function createSvgIcon(size, shapes) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.9");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  for (let i = 0; i < shapes.length; i = i + 1) {
    const shape = shapes[i];
    const node = document.createElementNS(SVG_NS, shape.tag);
    const keys = Object.keys(shape.attrs);
    for (let j = 0; j < keys.length; j = j + 1) {
      node.setAttribute(keys[j], shape.attrs[keys[j]]);
    }
    svg.appendChild(node);
  }

  return svg;
}

// Returns a small minimalist SVG icon representing a skin type option.
function createSkinTypeIcon(value) {
  if (value === "normal") {
    return createSvgIcon(18, [
      { tag: "path", attrs: { d: "M6 19C6 11.5 11.5 6 19 6c0 7.5-5.5 13-13 13z" } },
      { tag: "path", attrs: { d: "M6 19l6.5-6.5" } }
    ]);
  }
  if (value === "dry") {
    return createSvgIcon(18, [
      { tag: "path", attrs: { d: "M12 3.5C12 3.5 6 10.2 6 14.5a6 6 0 0 0 12 0C18 10.2 12 3.5 12 3.5z" } },
      { tag: "path", attrs: { d: "M9.5 15a2.5 2.5 0 0 0 2.5 2.5" } }
    ]);
  }
  if (value === "oily") {
    return createSvgIcon(18, [
      { tag: "path", attrs: { d: "M9.8 5C9.8 5 5 10.5 5 14a4.8 4.8 0 0 0 9.6 0C14.6 10.5 9.8 5 9.8 5z" } },
      { tag: "line", attrs: { x1: "18", y1: "4.5", x2: "18", y2: "8.5" } },
      { tag: "line", attrs: { x1: "16", y1: "6.5", x2: "20", y2: "6.5" } }
    ]);
  }
  if (value === "combination") {
    return createSvgIcon(18, [
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "8" } },
      { tag: "path", attrs: { d: "M12 4a8 8 0 0 1 0 16z", fill: "currentColor", stroke: "none", opacity: "0.28" } },
      { tag: "line", attrs: { x1: "12", y1: "4", x2: "12", y2: "20" } }
    ]);
  }
  return createSvgIcon(18, [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "8.5" } },
    { tag: "path", attrs: { d: "M9.6 9.5a2.4 2.4 0 0 1 4.6 1c0 1.5-2.2 1.9-2.2 3.1" } },
    { tag: "circle", attrs: { cx: "12", cy: "17", r: "0.75", fill: "currentColor", stroke: "none" } }
  ]);
}

// Returns a small SVG checkmark icon shown inside selected answer buttons.
function createCheckmarkIcon() {
  return createSvgIcon(13, [
    { tag: "polyline", attrs: { points: "5 12.5 10 17.5 19 7.5", "stroke-width": "2.6" } }
  ]);
}

// Returns a small sun SVG icon for morning usage badges.
function createSunIcon() {
  return createSvgIcon(13, [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } },
    { tag: "line", attrs: { x1: "12", y1: "2.5", x2: "12", y2: "5" } },
    { tag: "line", attrs: { x1: "12", y1: "19", x2: "12", y2: "21.5" } },
    { tag: "line", attrs: { x1: "2.5", y1: "12", x2: "5", y2: "12" } },
    { tag: "line", attrs: { x1: "19", y1: "12", x2: "21.5", y2: "12" } },
    { tag: "line", attrs: { x1: "5.3", y1: "5.3", x2: "7.1", y2: "7.1" } },
    { tag: "line", attrs: { x1: "16.9", y1: "16.9", x2: "18.7", y2: "18.7" } },
    { tag: "line", attrs: { x1: "5.3", y1: "18.7", x2: "7.1", y2: "16.9" } },
    { tag: "line", attrs: { x1: "16.9", y1: "7.1", x2: "18.7", y2: "5.3" } }
  ]);
}

// Returns a small moon SVG icon for evening usage badges.
function createMoonIcon() {
  return createSvgIcon(13, [
    { tag: "path", attrs: { d: "M20.5 13A8.5 8.5 0 1 1 11 3.5a6.8 6.8 0 0 0 9.5 9.5z" } }
  ]);
}

// Updates the top progress bar smoothly using GPU-accelerated scaling.
function updateProgressBar(percent) {
  const bar = document.getElementById("top-progress");
  const fill = document.getElementById("top-progress-fill");

  if (!bar || !fill) {
    return;
  }

  if (percent <= 0) {
    bar.classList.add("is-hidden");
    fill.style.transform = "scaleX(0)";
  } else {
    bar.classList.remove("is-hidden");
    fill.style.transform = `scaleX(${percent / 100})`;
  }
}

// Hides the current card immediately so cards never overlap, then slides in the next card.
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

  if (window.scrollY > 0) {
    window.scrollTo(0, 0);
  }
}

// Builds one floating PNG product image shown on the Arctic tundra in the hero screen.
function createHeroProduct(heroItem, product) {
  const link = document.createElement("a");
  link.className = heroItem.linkClass;
  link.href = product.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = product.name;
  link.setAttribute("aria-label", `${product.name} – Види на puraperla.mk`);

  const bottleWrap = document.createElement("span");
  bottleWrap.className = "hero-float-product";

  const img = document.createElement("img");
  img.className = heroItem.imageClass;
  img.src = heroItem.src;
  img.alt = product.name;
  img.width = heroItem.width;
  img.height = heroItem.height;
  img.decoding = "sync";
  img.fetchPriority = "high";
  img.addEventListener("error", () => {
    link.style.display = "none";
  });
  bottleWrap.appendChild(img);

  const shadowWrap = document.createElement("span");
  shadowWrap.className = "hero-float-shadow";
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
  wrap.className = "hero-float-ring";
  wrap.setAttribute("aria-hidden", "true");

  const ring = document.createElement("span");
  ring.className = "hero-product-ring";
  wrap.appendChild(ring);
  return wrap;
}

// Builds the decorative coconut images arranged around the hero bottle.
function createHeroCoconuts() {
  const coconuts = [];

  for (let i = 0; i < HERO_DECORATIONS.length; i = i + 1) {
    const item = HERO_DECORATIONS[i];
    const wrap = document.createElement("span");
    wrap.className = `hero-float-coconut hero-float-coconut-${i + 1}`;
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
    coconuts.push(wrap);
  }

  return coconuts;
}

// Groups the decorative ring, coconuts, and clickable hero products into one scene.
function createHeroShowcase(heroEntries) {
  const scene = document.createElement("div");
  scene.className = "hero-product-scene";

  scene.appendChild(createHeroRing());

  const coconuts = createHeroCoconuts();
  for (let i = 0; i < coconuts.length; i = i + 1) {
    scene.appendChild(coconuts[i]);
  }

  const pair = document.createElement("div");
  pair.className = "hero-products-pair";

  for (let i = 0; i < heroEntries.length; i = i + 1) {
    pair.appendChild(createHeroProduct(heroEntries[i].item, heroEntries[i].product));
  }

  scene.appendChild(pair);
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
    if (hasQuizProgress) {
      resetQuestionCards();
      hasQuizProgress = false;
    }
    showQuestion("forward");
  });

  textBox.appendChild(eyebrow);
  textBox.appendChild(heading);
  textBox.appendChild(intro);
  textBox.appendChild(startButton);
  content.appendChild(textBox);

  const heroEntries = [];
  for (let i = 0; i < HERO_PRODUCTS.length; i = i + 1) {
    const item = HERO_PRODUCTS[i];
    const product = PRODUCTS.find((entry) => entry.id === item.id);
    if (product) {
      heroEntries.push({ item: item, product: product });
    }
  }

  if (heroEntries.length > 0) {
    const productWrap = document.createElement("div");
    productWrap.className = "hero-product";
    productWrap.appendChild(createHeroShowcase(heroEntries));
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
    optionButton.className = question.multiple ? "btn-option btn-option-multi" : "btn-option";

    if (question.id === "skinType") {
      const iconWrap = document.createElement("span");
      iconWrap.className = "option-icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(createSkinTypeIcon(option.value));
      optionButton.appendChild(iconWrap);
    }

    const labelSpan = document.createElement("span");
    labelSpan.className = "option-label";
    labelSpan.textContent = option.label;
    optionButton.appendChild(labelSpan);

    const checkWrap = document.createElement("span");
    checkWrap.className = "option-check";
    checkWrap.setAttribute("aria-hidden", "true");
    checkWrap.appendChild(createCheckmarkIcon());
    optionButton.appendChild(checkWrap);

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
  hasQuizProgress = true;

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

// Formats a numeric price with a thousands comma separator (e.g. 1750 -> "1,750").
function formatPrice(amount) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Calculates the total orientation price of all products in the routine.
function calculateRoutineTotal(products) {
  let total = 0;
  for (let i = 0; i < products.length; i = i + 1) {
    total = total + (Number(products[i].price) || 0);
  }
  return total;
}

// Returns the Macedonian label rows for the customer's skin profile table.
function getSkinProfileRows(answers, productCount) {
  const skinType = SKIN_PROFILE_LABELS.skinType[answers.skinType] || "Не е наведено";
  const sensitivity = SKIN_PROFILE_LABELS.sensitivity[answers.sensitivity] || "Не е наведено";
  const mainGoal =
    SKIN_PROFILE_LABELS.priority[answers.priority] ||
    SKIN_PROFILE_LABELS.goal[answers.goal] ||
    "Основна нега";
  const routineTime = SKIN_PROFILE_LABELS.routineTime[answers.routineTime] || "2–3 минути";

  return [
    { category: "Тип на кожа", result: skinType },
    { category: "Чувствителност", result: sensitivity },
    { category: "Главна цел", result: mainGoal },
    { category: "Времетраење", result: routineTime },
    { category: "Препорачани производи", result: String(productCount) }
  ];
}

// Builds the "Вашиот профил на кожа" summary table shown above the products.
function createSkinProfileSection(answers, productCount) {
  const box = document.createElement("div");
  box.className = "profile-section";

  const title = document.createElement("h3");
  title.textContent = "Вашиот профил на кожа";
  box.appendChild(title);

  const table = document.createElement("table");
  table.className = "profile-table";

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");

  const catHead = document.createElement("th");
  catHead.scope = "col";
  catHead.textContent = "Категорија";

  const resHead = document.createElement("th");
  resHead.scope = "col";
  resHead.textContent = "Резултат";

  headRow.appendChild(catHead);
  headRow.appendChild(resHead);
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  const rows = getSkinProfileRows(answers, productCount);

  for (let i = 0; i < rows.length; i = i + 1) {
    const tr = document.createElement("tr");

    const tdCategory = document.createElement("td");
    tdCategory.textContent = rows[i].category;

    const tdResult = document.createElement("td");
    tdResult.textContent = rows[i].result;

    tr.appendChild(tdCategory);
    tr.appendChild(tdResult);
    tbody.appendChild(tr);
  }

  table.appendChild(tbody);
  box.appendChild(table);
  return box;
}

// Returns the usage schedule and key ingredients for a product from products.js facts.
function getProductDetails(product) {
  if (PRODUCT_DETAILS[product.id]) {
    return PRODUCT_DETAILS[product.id];
  }

  return {
    usage: { morning: true, evening: true, note: "" },
    ingredients: []
  };
}

// Returns a personalized Macedonian explanation of why the product was recommended.
function getProductRecommendationReason(product, answers) {
  const skinType = answers.skinType;
  const problems = answers.problems || [];
  const isSensitive = answers.sensitivity === "often" || answers.sensitivity === "very";

  if (product.id === 1) {
    if (skinType === "dry") {
      return "Одбран за вашата сува кожа: маслен серум со брза апсорпција кој ја храни кожата, помага во одржување на балансот и го враќа здравиот сјај.";
    }
    if (skinType === "normal") {
      return "Одбран за вашата нормална кожа: брзо се впива без да ги затвора порите и ја ревитализира кожата со витамини и растителни масла.";
    }
    return "Маслен серум со брза апсорпција кој ја храни и ревитализира кожата без да ги затвора порите.";
  }

  if (product.id === 2) {
    return "Погоден за масна и проблематична кожа: брзо се впива, ја храни кожата и помага во нега при склоност кон акни и флеки.";
  }

  if (product.id === 3) {
    if (problems.includes("pigment-spots") || problems.includes("acne-marks")) {
      return "Одбран за вашиот фокус на дамки и тен: стабилниот витамин Ц и растителните екстракти помагаат за поизедначен тен и сјаен изглед.";
    }
    return "Освежувачки серум со стабилна форма на витамин Ц и хијалуронска киселина за сјајна кожа и поизедначен тен.";
  }

  if (product.id === 4) {
    if (isSensitive) {
      return "Формулиран со стабилна форма на витамин Ц погодна и за чувствителна кожа — помага за изедначување на тенот, видливо избледување на дамки и нежна хидратација.";
    }
    return "Помага во баланс на тонусот, изедначување на тенот и нежна хидратација со јојоба масло и сквалеин.";
  }

  if (product.id === 14) {
    return "Длабински ја чисти кожата со зелена глина за намалување на нечистотии, митесери и акни, додека алое вера и маслата ја потхрануваат.";
  }

  if (product.id === 15) {
    return "Пилинг со зелена глина за масна и комбинирана кожа: нежно ги чисти порите и помага при митесери, акни и флеки.";
  }

  if (product.id === 16) {
    return "Нежна маска со бела глина за сува и чувствителна кожа: длабински ги чисти порите додека маслото од авокадо ја потхранува кожата.";
  }

  if (product.id === 17) {
    return "Пилинг со бела глина (каолин) за сува и нормална кожа: ги чисти порите, ја измазнува кожата, а камилицата и лавандата ја смируваат.";
  }

  if (product.id === 21) {
    return "Неабразивен длабински чистач со активен јаглен и чајно дрво — помага во регулација на себумот кај масна и проблематична кожа.";
  }

  if (product.id === 23) {
    return "Хијалуронска крема со 10% нијацинамид за масна, проблематична или чувствителна кожа — помага во баланс на себумот и заштита на кожата.";
  }

  if (product.id === 24) {
    if (skinType === "dry" || answers.afterWash === "tight") {
      return "Идеална за сува кожа и чувство на затегнатост: хијалуронската киселина врзува влага и ја одржува кожата хидрирана и еластична во текот на денот.";
    }
    if (isSensitive) {
      return "Погодна за чувствителна кожа: обезбедува долготрајна хидратација, свеж изглед и мекост во текот на целиот ден.";
    }
    return "Завршна хидратантна крема со хијалуронска киселина и растителни екстракти која ја задржува влагата и еластичноста на кожата.";
  }

  if (product.id === 39) {
    return "Прв чекор за темелно чистење: лесно ја растопува шминката и нечистотиите, оставајќи ја кожата мека и хидрирана.";
  }

  return getProductStep(product).reason;
}

// Builds the morning/evening usage indicator badges for a product card.
function createUsageBadges(usage) {
  const wrap = document.createElement("div");
  wrap.className = "usage-badges";

  if (usage.morning) {
    const morningBadge = document.createElement("span");
    morningBadge.className = "usage-badge usage-badge-morning";
    morningBadge.appendChild(createSunIcon());
    const text = document.createElement("span");
    text.textContent = "Наутро";
    morningBadge.appendChild(text);
    wrap.appendChild(morningBadge);
  }

  if (usage.evening) {
    const eveningBadge = document.createElement("span");
    eveningBadge.className = "usage-badge usage-badge-evening";
    eveningBadge.appendChild(createMoonIcon());
    const text = document.createElement("span");
    text.textContent = "Навечер";
    eveningBadge.appendChild(text);
    wrap.appendChild(eveningBadge);
  }

  if (usage.note) {
    const noteBadge = document.createElement("span");
    noteBadge.className = "usage-badge";
    noteBadge.textContent = usage.note;
    wrap.appendChild(noteBadge);
  }

  return wrap;
}

// Builds one numbered product card with usage badges, explanation, key ingredients, price, and purchase CTA.
function createProductCard(product, stepNumber, step, answers) {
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

  const details = getProductDetails(product);

  const metaRow = document.createElement("div");
  metaRow.className = "product-meta-row";

  const stepBadge = document.createElement("p");
  stepBadge.className = "step-badge";
  stepBadge.textContent = `Чекор ${stepNumber} • ${step.label}`;
  metaRow.appendChild(stepBadge);

  metaRow.appendChild(createUsageBadges(details.usage));
  body.appendChild(metaRow);

  const name = document.createElement("h3");
  name.textContent = product.name;
  body.appendChild(name);

  const collection = document.createElement("p");
  collection.className = "product-collection";
  collection.textContent = `Колекција: ${product.collection}`;
  body.appendChild(collection);

  const whyBox = document.createElement("div");
  whyBox.className = "product-why";

  const whyLabel = document.createElement("p");
  whyLabel.className = "product-why-label";
  whyLabel.textContent = "Зошто е препорачан";

  const whyText = document.createElement("p");
  whyText.className = "product-why-text";
  whyText.textContent = getProductRecommendationReason(product, answers);

  whyBox.appendChild(whyLabel);
  whyBox.appendChild(whyText);
  body.appendChild(whyBox);

  if (details.ingredients.length > 0) {
    const ingBox = document.createElement("div");
    ingBox.className = "product-ingredients";

    const ingLabel = document.createElement("p");
    ingLabel.className = "product-ingredients-label";
    ingLabel.textContent = "Клучни состојки";
    ingBox.appendChild(ingLabel);

    const ingList = document.createElement("div");
    ingList.className = "ingredient-list";

    for (let i = 0; i < details.ingredients.length; i = i + 1) {
      const tag = document.createElement("span");
      tag.className = "ingredient-tag";
      tag.textContent = details.ingredients[i];
      ingList.appendChild(tag);
    }

    ingBox.appendChild(ingList);
    body.appendChild(ingBox);
  }

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = `Ориентациона цена: ${formatPrice(product.price)} ден.`;
  body.appendChild(price);

  if (!product.inStock) {
    const stockLabel = document.createElement("p");
    stockLabel.className = "out-of-stock";
    stockLabel.textContent = "Моментално нема на залиха";
    body.appendChild(stockLabel);
  }

  const link = document.createElement("a");
  link.className = product.inStock ? "product-link" : "product-link product-link-muted";
  link.href = product.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = product.inStock ? "Купи на puraperla.mk →" : "Види на puraperla.mk →";
  body.appendChild(link);

  card.appendChild(body);
  return card;
}

// Builds the total orientation price summary card below the product list.
function createRoutineTotalBox(orderedProducts) {
  const total = calculateRoutineTotal(orderedProducts);
  const count = orderedProducts.length;
  const countWord = count === 1 ? "производ" : "производи";

  const box = document.createElement("div");
  box.className = "routine-total";

  const row = document.createElement("div");
  row.className = "routine-total-row";

  const label = document.createElement("span");
  label.className = "routine-total-label";
  label.textContent = "Вкупна ориентациона цена";

  const value = document.createElement("span");
  value.className = "routine-total-value";
  value.textContent = `${formatPrice(total)} ден.`;

  row.appendChild(label);
  row.appendChild(value);
  box.appendChild(row);

  const note = document.createElement("p");
  note.className = "routine-total-note";
  note.textContent = `Вкупно за ${count} ${countWord} според прикажаните ориентациони цени. Тековните цени проверете ги на puraperla.mk.`;
  box.appendChild(note);

  return box;
}

// Formats the recommended routine as plain text for downloading to the user's device.
function buildRoutineText(answers, orderedProducts, missing) {
  const lines = [];
  lines.push("PURA PERLA – ВАШАТА ПРЕДЛОЖЕНА РУТИНА");
  lines.push("=====================================");
  lines.push("");
  lines.push("Вашиот профил на кожа:");

  const profileRows = getSkinProfileRows(answers, orderedProducts.length);
  for (let i = 0; i < profileRows.length; i = i + 1) {
    lines.push(`- ${profileRows[i].category}: ${profileRows[i].result}`);
  }

  lines.push("");
  lines.push("Препорачани производи:");

  for (let i = 0; i < orderedProducts.length; i = i + 1) {
    const product = orderedProducts[i];
    const step = getProductStep(product);
    const details = getProductDetails(product);
    const timingParts = [];

    if (details.usage.morning) {
      timingParts.push("Наутро");
    }
    if (details.usage.evening) {
      timingParts.push("Навечер");
    }
    if (details.usage.note) {
      timingParts.push(details.usage.note);
    }

    lines.push("");
    lines.push(`${i + 1}. ${product.name} (${step.label})`);
    lines.push(`   Употреба: ${timingParts.join(", ")}`);
    lines.push(`   Зошто е препорачан: ${getProductRecommendationReason(product, answers)}`);
    if (details.ingredients.length > 0) {
      lines.push(`   Клучни состојки: ${details.ingredients.join(", ")}`);
    }
    lines.push(`   Ориентациона цена: ${formatPrice(product.price)} ден.`);
    lines.push(`   Линк: ${product.url}`);
  }

  const total = calculateRoutineTotal(orderedProducts);
  lines.push("");
  lines.push(`Вкупна ориентациона цена: ${formatPrice(total)} ден.`);

  if (missing.length > 0) {
    lines.push(`Напомена – недостасува во продавницата: ${missing.join(", ")}`);
  }

  lines.push("");
  lines.push(
    "Овој советник дава општи предлози за нега, не медицински совет. За проблеми со кожата, консултирајте дерматолог."
  );

  return lines.join("\n");
}

// Downloads the recommended routine as a local .txt file without storing user answers.
function saveRoutineFile(answers, orderedProducts, missing, feedbackEl) {
  const content = buildRoutineText(answers, orderedProducts, missing);
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "pura-perla-rutina.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);

  if (feedbackEl) {
    feedbackEl.textContent = "Рутината е зачувана како датотека (pura-perla-rutina.txt).";
  }
}

// Returns to the questionnaire while keeping existing selections so the user can edit answers.
function editAnswers() {
  clearTimeout(loadingTimer);

  if (answers.skinType === "normal") {
    const skinTypeIndex = QUESTIONS.findIndex((question) => question.id === "skinType");
    currentIndex = skinTypeIndex >= 0 ? skinTypeIndex : 0;
  } else {
    currentIndex = 0;
  }

  showQuestion("back");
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
  if (hasQuizProgress) {
    resetQuestionCards();
    hasQuizProgress = false;
  }
  start("back");
}

// Shows a confirmation dialog before clearing answers and restarting the quiz.
function showRestartConfirm() {
  if (document.getElementById("confirm-dialog")) {
    return;
  }

  const overlay = document.createElement("div");
  overlay.id = "confirm-dialog";
  overlay.className = "confirm-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "confirm-title");

  const box = document.createElement("div");
  box.className = "confirm-box";

  const title = document.createElement("h3");
  title.id = "confirm-title";
  title.textContent = "Почни одново?";

  const text = document.createElement("p");
  text.className = "confirm-text";
  text.textContent =
    "Вашите одговори и предложената рутина ќе бидат избришани. Дали сакате да започнете одново?";

  const actions = document.createElement("div");
  actions.className = "confirm-actions";

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.className = "btn-secondary";
  cancelButton.textContent = "Откажи";

  const confirmButton = document.createElement("button");
  confirmButton.type = "button";
  confirmButton.className = "btn-primary";
  confirmButton.textContent = "Почни одново";

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      closeDialog();
    }
  }

  function closeDialog() {
    document.removeEventListener("keydown", handleKeyDown);
    overlay.remove();
  }

  cancelButton.addEventListener("click", () => {
    closeDialog();
  });

  confirmButton.addEventListener("click", () => {
    closeDialog();
    restartQuiz();
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeDialog();
    }
  });

  actions.appendChild(cancelButton);
  actions.appendChild(confirmButton);
  box.appendChild(title);
  box.appendChild(text);
  box.appendChild(actions);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  document.addEventListener("keydown", handleKeyDown);
  cancelButton.focus();
}

// Returns to the welcome screen when the header logo is clicked.
function goHome() {
  clearTimeout(loadingTimer);
  if (activeCard === welcomeCard) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  start("back");
}

// Shows the skin profile, recommended routine, total price, disclaimer, and action buttons.
function showResult(answers) {
  updateProgressBar(100);
  const routine = getRoutine(answers);
  const orderedProducts = sortRoutineProducts(routine.products);

  const section = document.createElement("section");
  section.className = "card result-card temp-card";

  const heading = document.createElement("h2");
  heading.textContent = "Вашата предложена рутина";
  section.appendChild(heading);

  section.appendChild(createSkinProfileSection(answers, orderedProducts.length));

  const productList = document.createElement("div");
  productList.className = "product-list";

  for (let i = 0; i < orderedProducts.length; i = i + 1) {
    const product = orderedProducts[i];
    const step = getProductStep(product);
    productList.appendChild(createProductCard(product, i + 1, step, answers));
  }

  section.appendChild(productList);
  section.appendChild(createRoutineTotalBox(orderedProducts));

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

  const actions = document.createElement("div");
  actions.className = "result-actions";

  const feedbackEl = document.createElement("p");
  feedbackEl.className = "save-feedback";
  feedbackEl.setAttribute("aria-live", "polite");

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.className = "btn-primary";
  saveButton.textContent = "Зачувај ја рутината";
  saveButton.addEventListener("click", () => {
    saveRoutineFile(answers, orderedProducts, routine.missing, feedbackEl);
  });

  const pdfButton = document.createElement("button");
  pdfButton.type = "button";
  pdfButton.className = "btn-secondary";
  pdfButton.textContent = "Преземи PDF";
  pdfButton.addEventListener("click", () => {
    window.print();
  });

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "btn-secondary";
  editButton.textContent = "Промени ги одговорите";
  editButton.addEventListener("click", () => {
    editAnswers();
  });

  actions.appendChild(saveButton);
  actions.appendChild(pdfButton);
  actions.appendChild(editButton);
  section.appendChild(actions);
  section.appendChild(feedbackEl);

  const restartButton = document.createElement("button");
  restartButton.type = "button";
  restartButton.className = "btn-text-link";
  restartButton.textContent = "Почни одново";
  restartButton.addEventListener("click", () => {
    showRestartConfirm();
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

// Connects the header logo button so clicking it returns to the welcome screen.
function initLogoHome() {
  const logoButton = document.getElementById("logo-home-button");
  if (!logoButton) {
    return;
  }

  logoButton.addEventListener("click", () => {
    goHome();
  });
}

initPageLoader();
initThemeToggle();
initLogoHome();
initQuiz();
start("none");
