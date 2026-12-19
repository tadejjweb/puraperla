let answers = {};
let currentIndex = 0;

// Shows the welcome screen with a heading, short intro, and Start button.
function start() {
  const app = document.getElementById("app");
  app.textContent = "";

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
    showQuestion();
  });

  section.appendChild(heading);
  section.appendChild(intro);
  section.appendChild(startButton);
  app.appendChild(section);
}

// Displays the current question, its options, progress, and navigation buttons.
function showQuestion() {
  const question = QUESTIONS[currentIndex];
  const app = document.getElementById("app");
  app.textContent = "";

  const section = document.createElement("section");
  section.className = "card";

  const progress = document.createElement("p");
  progress.className = "progress";
  progress.textContent = `Прашање ${currentIndex + 1} од ${QUESTIONS.length}`;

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

    if (question.multiple) {
      const savedList = answers[question.id] || [];
      if (savedList.includes(option.value)) {
        optionButton.classList.add("selected");
      }
    } else if (answers[question.id] === option.value) {
      optionButton.classList.add("selected");
    }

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
  app.appendChild(section);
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
    showResult(answers);
    return;
  }

  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex = currentIndex + 1;
    showQuestion();
  } else {
    showResult(answers);
  }
}

// Moves to the previous question while keeping saved answers.
function goBack() {
  if (currentIndex > 0) {
    currentIndex = currentIndex - 1;
    showQuestion();
  } else {
    start();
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

// Builds one product card with name, collection, price, stock status, and shop link.
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const name = document.createElement("h3");
  name.textContent = product.name;
  card.appendChild(name);

  const collection = document.createElement("p");
  collection.className = "product-collection";
  collection.textContent = `Колекција: ${product.collection}`;
  card.appendChild(collection);

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = `Ориентациона цена: ${product.price} ден`;
  card.appendChild(price);

  if (!product.inStock) {
    const stockLabel = document.createElement("p");
    stockLabel.className = "out-of-stock";
    stockLabel.textContent = "Моментално нема на залиха";
    card.appendChild(stockLabel);
  }

  const link = document.createElement("a");
  link.className = "product-link";
  link.href = product.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Види на puraperla.mk";
  card.appendChild(link);

  return card;
}

// Clears saved answers and returns to the welcome screen.
function restartQuiz() {
  answers = {};
  currentIndex = 0;
  start();
}

// Shows the recommended routine, missing items note, disclaimer, and Start again button.
function showResult(answers) {
  const routine = getRoutine(answers);
  const app = document.getElementById("app");
  app.textContent = "";

  const section = document.createElement("section");
  section.className = "card result-card";

  const heading = document.createElement("h2");
  heading.textContent = "Вашата предложена рутина";
  section.appendChild(heading);

  const productList = document.createElement("div");
  productList.className = "product-list";

  for (let i = 0; i < routine.products.length; i = i + 1) {
    const product = routine.products[i];
    if (product) {
      productList.appendChild(createProductCard(product));
    }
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

  app.appendChild(section);
}

start();
