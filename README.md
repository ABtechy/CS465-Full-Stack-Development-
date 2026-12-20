CS 465 Full Stack Development I
Travlr Getaways Full Stack Web Application

Project Overview

Travlr Getaways is a full-stack travel application developed using the MEAN stack, which includes MongoDB, Express, Angular, and Node.js. The project includes a customer-facing website for viewing travel packages and an administrative single-page application (SPA) for managing trip information. The application also uses RESTful APIs to communicate with MongoDB and JWT authentication to help secure administrative functionality.

Throughout this project, I worked on connecting the frontend and backend, managing database information, testing API requests, and implementing security features.

Architecture

One of the biggest things I learned during this project was how different frontend technologies work together in a full-stack application. The customer-facing website uses Express with HTML templates to display travel information, while JavaScript provides functionality and helps manage how information is presented. Angular takes a different approach by using a single-page application with reusable components and services. Instead of loading an entirely new page for every interaction, the SPA allows administrators to move between features and manage trip information within the same application. Although Angular required more setup and troubleshooting, I found that its component-based structure made the application easier to organize as more features were added.

MongoDB was used for the backend because it is a NoSQL database that stores information in flexible, document-based structures. This worked well for Travlr Getaways because travel packages contain different types of information, including destinations, prices, trip lengths, and descriptions. MongoDB also works well with JSON-style data, making it easier to exchange information between the database, Express API, and Angular application.

Functionality

JSON and JavaScript are related, but they serve different purposes. JavaScript is a programming language used to create functionality and control application behavior, while JSON is a format used to organize and exchange data. Throughout this project, JSON helped connect the frontend and backend by allowing the API to send trip information between MongoDB and Angular. For example, when the administrator application requested available trips, the API returned the information in JSON format, which Angular used to display the trip cards.

I also learned how refactoring code can improve an application's functionality and organization. One example was separating the trip card HTML into a reusable Angular component instead of maintaining the same code in multiple places. This made the application easier to manage and allowed features such as the Edit Trip button to be handled within the component. I also worked with services to keep API communication separate from the interface components. Reusable UI components help reduce duplicate code, improve consistency, and make future changes easier because updates can be made in one location rather than throughout the application.

Testing

Testing was probably one of the most challenging parts of this project, but it was also where I learned the most. I used Postman to test RESTful API endpoints and verify that the application could communicate with MongoDB. GET requests were used to retrieve trip information, POST requests allowed new records to be created, and PUT requests were used to update existing trips. Each endpoint serves a specific purpose, and I learned that even something as small as leaving the trip code out of a PUT request could result in a 404 error.

Adding security introduced another layer of testing because administrative functions needed to be protected from unauthorized access. I implemented JWT authentication and tested user registration and token generation through Postman. I also learned how important it is to configure authentication services and routes correctly. Several errors came from missing imports, incorrect variable names, and issues with middleware configuration. Working through these problems helped me understand why testing both individual API endpoints and the complete application is necessary.

Reflection

This course helped me gain a much better understanding of how full-stack applications are developed and how the different technologies communicate with one another. Before this project, I had experience working with programming languages and databases, but building Travlr Getaways gave me the opportunity to see how everything connects in an actual web application.

One of the biggest skills I developed was troubleshooting. There were several times when I fixed one issue only to encounter another, especially while working with Angular and authentication. Although it was frustrating, I learned to slow down, review error messages, and work through problems one step at a time. I also strengthened my understanding of RESTful APIs, MongoDB, reusable components, and authentication.

As someone transitioning from a medical background into computer science with a concentration in data analysis, I believe these skills will help me become a stronger candidate in the technology field. This project gave me practical experience with application development, database management, problem-solving, and software testing. More importantly, it helped me become more confident in my ability to work through technical challenges and understand how different parts of a system work together.
