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

if (!difficultySelect || !sampleText) {
  throw new Error("The difficulty selector or sample text element is missing.");
}

function displayRandomSample() {
  const options = sampleTexts[difficultySelect.value];

  if (!options) {
    throw new Error(`No sample texts are configured for "${difficultySelect.value}".`);
  }

  const randomIndex = Math.floor(Math.random() * options.length);
  sampleText.textContent = options[randomIndex];
}

difficultySelect.addEventListener("change", displayRandomSample);
displayRandomSample();
