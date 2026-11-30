# Login Authentication System

## Project Overview

A Login Authentication System developed using HTML, CSS,
JavaScript, Node.js, Express.js and SQLite.

This project allows users to register, log in, access a
protected dashboard and securely log out.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite
- bcrypt
- express-session

## Features

1. User registration
2. Username and email validation
3. Password validation
4. Duplicate account prevention
5. Password hashing using bcrypt
6. Login using username or email
7. Session-based authentication
8. Protected dashboard
9. Logout functionality

## Installation

1. Install Node.js.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

   npm install

5. Start the application:

   npm run dev

6. Open your browser and visit:

   http://localhost:3000/register.html

## Database

SQLite is used to store registered user details.
Passwords are hashed using bcrypt before storage.

## Security Note

This is an educational internship project.
For production use, configure HTTPS, a strong secret,
a persistent session store, CSRF protection and
additional security measures.