const form = document.getElementById('bmi-form');
const errorMessage = document.getElementById('error-message');

form.addEventListener('submit', (event) => {
  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);

  if (!weight || !height || weight <= 0 || height <= 0) {
    event.preventDefault();
    errorMessage.textContent = 'Please enter positive numbers for weight and height.';
  } else if (height > 3) {
    event.preventDefault();
    errorMessage.textContent = 'Height must be in meters, for example 1.75';
  } else {
    errorMessage.textContent = '';
  }
});