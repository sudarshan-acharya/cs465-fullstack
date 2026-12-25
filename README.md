# Travlr Getaways - Full-Stack Travel Application

## Project Overview

Travlr Getaways is a full-stack travel application developed as part of the CS-465 Full Stack Development I course at Southern New Hampshire University.

The application includes a customer-facing travel website and an administrator dashboard. Customers can browse travel information, while administrators can log in and manage trip information through the administrative interface.

The project demonstrates the integration of frontend development, backend services, RESTful APIs, database operations, and user authentication.

## Technologies Used

- **Frontend:** Angular, HTML, CSS, JavaScript, Handlebars
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **API Testing:** Postman
- **Version Control:** Git and GitHub

## Application Architecture

The application uses two frontend interfaces connected to a shared backend.

### Customer-Facing Website

- Built using Express, HTML, CSS, JavaScript, and Handlebars.
- Uses dynamic templates to display travel and trip information.
- Retrieves trip information through the backend.

### Administrator Dashboard

- Developed using Angular as a single-page application (SPA).
- Provides an administrator login interface.
- Allows administrators to view, add, update, and delete trip information.
- Uses Angular components and services to communicate with the backend API.

### Backend and Database

- Built with Node.js and Express.js.
- Uses RESTful API endpoints to handle application requests.
- Uses MongoDB to store trip and user information.
- Uses Mongoose for database models, schemas, and data operations.
- Exchanges application data between the frontend and backend using JSON.

## Key Features

- Dynamic display of travel and trip information.
- Administrator registration and login.
- Trip listing and management.
- Create, retrieve, update, and delete operations (CRUD).
- JWT-based authentication for protected administrative operations.
- Communication between Angular, Express APIs, and MongoDB.

## Authentication and Security

Implemented user registration and login functionality with JSON Web Token (JWT) authentication.

After successful login, the application provides an authentication token that is used when accessing protected API operations. This helps restrict administrative functions to authenticated users.

## Development and Testing

During development, I worked on integrating the customer-facing website, Angular administrator dashboard, Express backend, and MongoDB database.

My work included:

- Refactoring static HTML pages into reusable Handlebars templates.
- Organizing backend API routes and controllers.
- Using Angular components and services to separate interface logic from API communication.
- Implementing and testing RESTful API operations.
- Testing API requests and responses using Postman.
- Testing administrator login and trip management through the Angular application.
- Verifying that changes were saved in MongoDB.
- Troubleshooting authentication and application integration issues.

## What I Learned

This project helped me understand how different parts of a full-stack application work together. I gained practical experience with frontend and backend development, RESTful APIs, database integration, authentication, and application testing.

Working on Travlr Getaways also improved my understanding of application architecture and the importance of separating responsibilities between frontend components, backend controllers, API routes, and database models.

## Project Status

Completed as an academic project for CS-465: Full Stack Development I at Southern New Hampshire University.

## Author

**Sudarshan Acharya**

Bachelor of Science in Computer Science

GitHub: [sudarshan-acharya](https://github.com/sudarshan-acharya)
