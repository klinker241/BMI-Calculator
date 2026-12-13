BMI Calculator

Student: Muhammed Utemisov
Group: SE-2514
Course: WEB Technologies 2 (Back End)
Assignment 1

Project Description

This project is a simple BMI Calculator created using Node.js and Express.js. It allows users to enter their weight and height, calculate their Body Mass Index (BMI), and see their weight category.

Technologies Used

Node.js – server-side JavaScript environment.
Express.js – framework for creating the server and routes.
HTML – used to create the calculator form.
CSS – used to style the website.
npm – used to install project dependencies.

Project Structure

BMI-Calculator/
public/
index.html
style.css
server.js
package.json
package-lock.json

Step 1. Project Initialization

First, I created a Node.js project and installed Express.js using npm. Express.js is used to handle HTTP requests and create routes.

Step 2. Project Structure

I created the main server.js file and a public folder. The public folder contains the HTML page and CSS file.

Step 3. Express Server

I created an Express server that runs on port 3000. I also added middleware to process form data and routes to display the form and calculate BMI.

Step 4. HTML Form

I created an HTML form where users can enter their weight in kilograms and height in meters. The form sends the data to the server using the POST method.

Step 5. CSS Styling

I added CSS to make the calculator look better. The page uses a simple layout, colors, and responsive design for smaller screens.

Step 6. BMI Calculation

The server receives the entered values and calculates BMI using the following formula:

BMI = weight / (height * height)

After calculating the result, the server determines the user's BMI category.

Step 7. BMI Categories

The calculator displays one of four categories depending on the result:

Below 18.5 – Underweight
18.5 to below 25 – Normal weight
25 to below 30 – Overweight
30 or above – Obese

Step 8. Input Validation

I added server-side validation to check that both fields contain valid positive numbers. If the user enters invalid values, the server displays an error message.

<img width="328" height="95" alt="image" src="https://github.com/user-attachments/assets/fd488a38-0132-49e4-9289-8f0f21f14664" />
<img width="1481" height="1047" alt="image" src="https://github.com/user-attachments/assets/a2681632-24c2-4d7c-ac15-648cd791f0db" />
<img width="1482" height="1042" alt="image" src="https://github.com/user-attachments/assets/7944910c-439b-476d-8d99-d113bd67cde1" />
<img width="1485" height="1012" alt="image" src="https://github.com/user-attachments/assets/20432f5f-b2ac-4f1d-adb8-38db192b8028" />
<img width="1478" height="857" alt="image" src="https://github.com/user-attachments/assets/b61b2e59-e8a6-4153-a1b5-b77809c42a65" />
<img width="1480" height="866" alt="image" src="https://github.com/user-attachments/assets/2ff4abc4-9c79-4b4e-9dc3-e58558b4841a" />

Conclusion

During this assignment, I learned how to create a simple server using Node.js and Express.js. I practiced working with GET and POST routes, processing form data, validating user input, and calculating BMI on the server side.
