const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div');

const isValidUSNumber = (number) => {
  const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?(\d{3})[\s\-]?(\d{4})$/;
  return phoneRegex.test(number);
};

const displayResult = (input) => {
  if (input === '') {
    alert('Please provide a phone number');
    return;
  }

  const isValid = isValidUSNumber(input);
  const resultText = `${isValid ? 'Valid' : 'Invalid'} US number: ${input}`;
  const color = isValid ? '#00471b' : '#4d3800';

  const pTag = document.createElement('p');
  pTag.className = 'results-text';
  pTag.style.color = color;
  pTag.textContent = resultText;
  resultsDiv.appendChild(pTag);
};

const handleCheck = () => {
  displayResult(userInput.value);
  userInput.value = '';
};

checkBtn.addEventListener('click', handleCheck);
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleCheck();
  }
});

clearBtn.addEventListener('click', () => {
  resultsDiv.textContent = '';
});