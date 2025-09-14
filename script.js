const hoverBtn = document.getElementById('hoverBtn');
const animatedBox = document.getElementById('colorBox');

let colorIndex = 0;
const colors = ["#4caf50", "#2196f3", "#f44336", "#ffeb3b", "#9c27b0"];

const numInput = document.getElementById("numInput");
const squareBtn = document.getElementById("squareBtn");
const squareResult = document.getElementById("squareResult");

const colorBox = document.getElementById("colorBox");
const changeColorBtn = document.getElementById("changeColorBtn");

hoverBtn.addEventListener('click', () => {
  if (animatedBox.style.animationPlayState === 'paused') {
    animatedBox.style.animationPlayState = 'running';
    hoverBtn.textContent = 'Pause Bounce';
  } else {
    animatedBox.style.animationPlayState = 'paused';
    hoverBtn.textContent = 'Start Bounce';
  }
});

/* FUNCTION: calculate square */
function calculateSquare(number) {
  // Local variable
  let result = number * number;
  return result;
}

/* FUNCTION: update square in DOM */
function displaySquare() {
  const num = parseFloat(numInput.value);
  if (isNaN(num)) {
    squareResult.textContent = "Please enter a valid number!";
  } else {
    // Call calculateSquare function
    const square = calculateSquare(num);
    squareResult.textContent = `Square: ${square}`;
  }
}

/* FUNCTION: change box color using global scope variable */
function changeBoxColor() {
  colorBox.style.backgroundColor = colors[colorIndex];
  colorIndex = (colorIndex + 1) % colors.length; // loop through colors
}

/* FUNCTION: toggle bounce effect */
function toggleBounce(box) {
  if (box.style.transform === "translateY(-30px)") {
    box.style.transform = "translateY(0)";
  } else {
    box.style.transform = "translateY(-30px)";
  }
}

/* EVENT LISTENERS */
squareBtn.addEventListener("click", displaySquare);
changeColorBtn.addEventListener("click", () => {
  changeBoxColor();
  toggleBounce(colorBox);
});

/* FUNCTION: open/close modal */
function openModal() {
  modal.classList.add('show');
}

function closeModal() {
  modal.classList.remove('show');
}

/* EVENT LISTENERS */
changeColorBtn.addEventListener('click', changeBoxColor);
squareBtn.addEventListener('click', displaySquare);
openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

// Close modal if clicking outside content
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
