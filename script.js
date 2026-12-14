/*
  Program: Student Personal Information Script
  Objective: Store personal details using JavaScript variables and 
             display them in the browser console.
*/

// Declare variables to store the student's personal information
let studentName = "Kylie P. Basilisco";
let age = 17;
let gradeAndSection = "Grade 11 - ICT Onyx";
let favoriteSubject = "Programming";

// Display the student's information in the browser console
console.log("Student Name: " + studentName);
console.log("Age: " + age);
console.log("Grade and Section: " + gradeAndSection);
console.log("Favorite Subject: " + favoriteSubject);

// Update the webpage text dynamically to match the JS variables
document.getElementById("name").textContent = studentName;
document.getElementById("age").textContent = age;
document.getElementById("grade-section").textContent = gradeAndSection;
document.getElementById("subject").textContent = favoriteSubject;