const sampleTexts = {
  easy: [
    "The sun is warm. I like to read a book.",
    "Sam has a small dog. They walk in the park.",
    "We made a cake and shared it with our friends.",
  ],
  medium: [
    "Before breakfast, Maya checked the weather and packed her blue umbrella.",
    "The train arrived early, so we found seats beside the window.",
    "After finishing his homework, Leo rode his bicycle around the neighborhood.",
  ],
  hard: [
    "Although the forecast predicted rain, the hikers continued along the narrow, winding trail.",
    "The engineer revised the design twice; each adjustment improved its efficiency and reliability.",
    "When the unexpected announcement ended, the audience exchanged puzzled looks before applauding.",
  ],
};

const difficultySelect = document.getElementById("difficulty-select");
const sampleText = document.getElementById("sample-text");
const startButton = document.getElementById("start-button");
const stopButton = document.getElementById("stop-button");
const retryButton = document.getElementById("retry-button");
const typingInput = document.getElementById("typing-input");
const resultTime = document.getElementById("result-time");
const resultWpm = document.getElementById("result-wpm");
const resultLevel = document.getElementById("result-level");

if (
  !difficultySelect ||
  !sampleText ||
  !startButton ||
  !stopButton ||
  !retryButton ||
  !typingInput ||
  !resultTime ||
  !resultWpm ||
  !resultLevel
) {
  throw new Error("One or more typing test elements are missing.");
}

let testStartTime = null;

function displayRandomSample() {
  const options = sampleTexts[difficultySelect.value];

  if (!options) {
    throw new Error(`No sample texts are configured for "${difficultySelect.value}".`);
  }

  const randomIndex = Math.floor(Math.random() * options.length);
  sampleText.textContent = options[randomIndex];
  highlightTypedWords();
}

function highlightTypedWords() {
  const sampleWords = sampleText.textContent.trim().split(/\s+/);
  const typedText = typingInput.value.trim();
  const typedWords = typedText ? typedText.split(/\s+/) : [];
  const highlightedText = document.createDocumentFragment();

  sampleWords.forEach((word, index) => {
    const wordElement = document.createElement("span");
    wordElement.textContent = word;

    if (index < typedWords.length) {
      wordElement.classList.add(
        typedWords[index] === word ? "correct-word" : "incorrect-word",
      );
    }

    highlightedText.appendChild(wordElement);

    if (index < sampleWords.length - 1) {
      highlightedText.appendChild(document.createTextNode(" "));
    }
  });

  sampleText.replaceChildren(highlightedText);
}

function calculateWpm(elapsedTimeSeconds) {
  if (elapsedTimeSeconds <= 0) {
    return 0;
  }

  const sampleWords = sampleText.textContent.trim().split(/\s+/);
  const typedWords = typingInput.value.trim().split(/\s+/);
  const correctWordCount = typedWords.reduce(
    (count, word, index) => count + (word === sampleWords[index] ? 1 : 0),
    0,
  );

  return Math.round(correctWordCount / (elapsedTimeSeconds / 60));
}

function displayResults(elapsedTimeSeconds) {
  resultWpm.textContent = String(calculateWpm(elapsedTimeSeconds));
  resultLevel.textContent =
    difficultySelect.options[difficultySelect.selectedIndex].text;
}

function startTest() {
  typingInput.value = "";
  highlightTypedWords();
  typingInput.disabled = false;
  testStartTime = performance.now();
  startButton.disabled = true;
  stopButton.disabled = false;
}

function stopTest() {
  if (testStartTime === null) {
    return;
  }

  const elapsedTimeSeconds = (performance.now() - testStartTime) / 1000;
  resultTime.textContent = `${elapsedTimeSeconds.toFixed(2)}s`;
  displayResults(elapsedTimeSeconds);
  testStartTime = null;
  typingInput.disabled = true;
  stopButton.disabled = true;
}

function retryTest() {
  testStartTime = null;
  resultTime.textContent = "0.00s";
  startButton.disabled = false;
  stopButton.disabled = true;
  typingInput.disabled = true;
}

difficultySelect.addEventListener("change", displayRandomSample);
typingInput.addEventListener("input", highlightTypedWords);
startButton.addEventListener("click", startTest);
stopButton.addEventListener("click", stopTest);
retryButton.addEventListener("click", retryTest);
stopButton.disabled = true;
typingInput.disabled = true;
displayRandomSample();
