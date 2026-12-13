
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware for parsing form data
app.use(express.urlencoded({ extended: true }));

// Serve CSS files
app.use(express.static(path.join(__dirname, 'public')));

// GET route: display the BMI calculator form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST route: calculate BMI
app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Server-side validation
    if (
        req.body.weight === undefined ||
        req.body.height === undefined ||
        req.body.weight.trim() === '' ||
        req.body.height.trim() === '' ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h2>Invalid input!</h2>
            <p>Please enter valid positive numbers.</p>
            <a href="/">Go back</a>
        `);
    }

    // BMI calculation
    const bmi = weight / (height * height);

    // Determine BMI category
    let category;
    let resultClass;

    if (bmi < 18.5) {
        category = 'Underweight';
        resultClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        resultClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        resultClass = 'overweight';
    } else {
        category = 'Obese';
        resultClass = 'obese';
    }

    // Return result to the user
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>
                <div class="result ${resultClass}">
                    <h2>${bmi.toFixed(2)}</h2>
                    <p>${category}</p>
                </div>
                <a href="/" class="button">Calculate Again</a>
            </div>
        </body>
        </html>
    `);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});