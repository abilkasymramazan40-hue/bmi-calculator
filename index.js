const express = require('express');
const path = require('path');
const { calculateBMI, getCategory } = require('./utils/bmi');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

function renderPage(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="card">
        <h1>${title}</h1>
        ${content}
        <a href="/" class="back-link">Calculate again</a>
      </div>
    </body>
    </html>
  `;
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
  if (!req.body.weight || !req.body.height) {
    return res.status(400).send(renderPage('Error', `
      <div class="result error">
        <p>Please fill in both weight and height.</p>
      </div>
    `));
  }

  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(renderPage('Error', `
      <div class="result error">
        <p>Weight and height must be positive numbers.</p>
      </div>
    `));
  }

  if (height > 3) {
    return res.status(400).send(renderPage('Error', `
      <div class="result error">
        <p>Height must be in meters, for example 1.75</p>
      </div>
    `));
  }

  const bmi = calculateBMI(weight, height);
  const category = getCategory(bmi);

  res.send(renderPage('Your Result', `
    <div class="result ${category.cssClass}">
      <p class="bmi-value">BMI: ${bmi.toFixed(1)}</p>
      <p class="bmi-category">${category.name}</p>
    </div>
    <p>Weight: ${weight} kg, Height: ${height} m</p>
  `));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
