# CS-465 Full Stack Development with MEAN

## Architecture

The Travlr Getaways application uses two types of frontend development. The customer-facing website uses Express with HTML, CSS, JavaScript, and Handlebars templates to display travel information. Handlebars allows the website to display trip information dynamically instead of using only static HTML pages. The administrator side uses Angular to build a single-page application (SPA). Unlike the customer-facing website, the Angular application allows administrators to log in, view trips, add new trips, edit existing trips, and delete trips without reloading the entire application. Both frontend applications communicate with the same backend, but they serve different purposes.

The backend uses MongoDB because it stores information in flexible document formats, which works well with JSON data used throughout the application. MongoDB also works with Mongoose, which makes it easier to create models and schemas and communicate with the database. This allows the application to store and retrieve trip and user information.

## Functionality

JSON and JavaScript are different because JavaScript is a programming language, while JSON is a format used to store and exchange data. In the Travlr Getaways application, JSON connects the frontend and backend by allowing the Angular application to send requests to the Express API and receive information from the server. For example, when the administrator opens the trip listing, the frontend sends a GET request and receives trip information in JSON format. The information is then displayed on the screen.

During development, I refactored the application by moving the static HTML pages into Handlebars templates so trip information could be displayed dynamically. I also separated the API routes and controllers from the customer-facing application to make the backend easier to organize and maintain. On the Angular side, components and services were used to separate the user interface from the code that communicates with the API. Reusable UI components make development easier because the same component or service can be used in different parts of the application. This also helps avoid repeating code and makes future updates easier.

## Testing

Testing the API is important because the frontend and backend need to communicate correctly. Different HTTP methods are used depending on the operation. For example, GET is used to retrieve trips, POST is used to register users, log in, and add trips, PUT is used to update existing trips, and DELETE is used to remove trips. These requests are handled by different API endpoints in the Express application.

I used Postman to test the API endpoints and check that the server returned the expected responses. After adding authentication, testing became a little more difficult because protected requests required a valid JSON Web Token (JWT). I first had to log in and receive a token before testing the add, update, and delete operations. I also tested the Angular application by logging in, viewing trips, adding a new trip, and updating its information. This helped confirm that the frontend was communicating with the API and that the changes were saved in MongoDB.

## Reflection

This course helped me understand how the frontend, backend, API, and database work together to build a full stack web application. Before this course, I had some experience with programming, but I had not built a complete application using all these technologies together. Working on Travlr Getaways gave me a better understanding of how to build both the customer-facing website and the administrator application.

I learned how to work with Node.js, Express, Angular, MongoDB, Mongoose, RESTful APIs, and JWT authentication. I also gained experience testing API requests using Postman, working with GitHub branches, and troubleshooting problems during development. Some parts were challenging, especially connecting the different parts of the application and getting authentication to work correctly. However, working through these problems helped me understand the development process better.

My goal is to work in the software development field, especially in a junior backend developer or other entry-level development role. The skills I learned in this course will help me because I now have experience working with both frontend and backend technologies. Completing this project also gives me a full stack application that I can include in my GitHub portfolio to show employers what I have learned and what I can build.
