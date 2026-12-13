# Assignment 1: BMI Calculator with Node.js and Express

**Student:** Abilkassym Ramazan
**Group:** SE-2513
**Course:** Web Technologies 2 

## Objective

The goal of this assignment is to learn Node.js routing and HTTP request handling. I built a BMI (Body Mass Index) calculator web service with Node.js and Express. The user enters weight and height in a form, the server validates the data, calculates the BMI and returns the result with a color-coded category.

## Technologies

- Node.js v26 (LTS)
- Express 5
- HTML, CSS, JavaScript
- Git and GitHub

## Project Structure

```
bmi-calculator/
├── public/
│   ├── index.html     # page with the BMI form
│   ├── style.css      # styles and color-coded results
│   └── script.js      # client-side input validation
├── utils/
│   └── bmi.js         # BMI formula and category logic
├── screenshots/       # screenshots for this report
├── index.js           # Express server and routes
├── package.json
└── .gitignore
```

## How to Run

```
git clone https://github.com/abilkasymramazan40-hue/bmi-calculator.git
cd bmi-calculator
npm install
node index.js
```

Then open http://localhost:3000 in the browser.

## Routes

| Method | Path | Description |
|---|---|---|
| GET | `/` | Shows the HTML form for weight and height |
| POST | `/calculate-bmi` | Validates input, calculates BMI and shows the result |

## BMI Formula and Categories

BMI = weight (kg) / height² (m)

| BMI | Category | Color |
|---|---|---|
| less than 18.5 | Underweight | Blue |
| 18.5 to less than 25 | Normal weight | Green |
| 25 to less than 30 | Overweight | Yellow |
| 30 and more | Obese | Red |

I used `bmi < 25` and `bmi < 30` instead of 24.9 and 29.9, so that values like 24.95 do not fall between categories.

---

## Step-by-Step Report

### Step 1: Install Node.js, npm and Git

I installed Node.js LTS from nodejs.org (npm is included) and checked the versions of Node.js, npm and Git in the terminal.

### Step 2: Initialize the project

I created the `bmi-calculator` folder and ran `npm init -y`. This created `package.json`, the description file of the project.

### Step 3: Install Express

I installed Express with `npm install express`. Express appeared in `dependencies` in `package.json`, and the `node_modules` folder was created.

### Step 4: Create the Express server

I created `index.js`, created the Express app and started it on port 3000 with `app.listen()`.

### Step 5: Middleware and request parsing

I enabled `app.use(express.urlencoded({ extended: true }))`. This middleware reads form data and puts it into `req.body`. I also added `express.static` to serve files from the `public` folder (CSS and JS).

### Step 6: GET / route with the HTML form

The `GET /` route sends `public/index.html`. The form sends `weight` and `height` with the POST method to `/calculate-bmi`.

### Step 7: POST /calculate-bmi route

I created the `POST /calculate-bmi` route and checked that the server receives the form data in `req.body`. All form values arrive as strings.

### Step 8: Server-side validation

The server checks that both values are present, converts them to numbers with `Number()`, and checks that they are finite (`Number.isFinite`) and strictly greater than 0. If the data is invalid, the server returns status **400 Bad Request** with an error message.

### Step 9: BMI calculation and result

I moved the formula and the category logic into a separate module `utils/bmi.js` (`calculateBMI` and `getCategory`) and imported it in `index.js` with `require`. The server shows the BMI value rounded to 1 decimal place and the category on the result page.

### Step 10: User interface and colors

I added `style.css` with a centered card layout, styled inputs and buttons, responsive design for small screens (`@media`), and color-coded results. I also added `script.js` that checks the inputs in the browser before sending and shows a message if they are not positive numbers. The server validation still works, because the frontend can be bypassed.

### Step 11: Git and GitHub

I created `.gitignore` (to exclude `node_modules/` and `.env`), initialized a Git repository, made small commits for each part of the project, and pushed the code to a public GitHub repository.

---

## Screenshots

### BMI form (GET /)

![BMI form](screenshots/form.png)

### BMI result (POST /calculate-bmi)

![BMI result](screenshots/result.png)

---

## Summary

In this assignment I built a working BMI calculator with Node.js and Express. I learned how to create an Express server, how routes work for different HTTP methods (GET and POST), how middleware parses form data into `req.body`, and why the server must validate input itself and answer with status 400 for bad data. I also split the code into modules, styled the page with CSS, and used Git with small commits and GitHub to publish the project.

## Use of AI Tools

I used Claude (AI assistant) to explain concepts step by step and to suggest code, which I studied, tested and adapted myself. I understand every part of the code and am responsible for it.

