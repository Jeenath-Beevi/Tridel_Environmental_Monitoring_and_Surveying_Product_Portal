Tridel – Environmental Monitoring and Surveying Product Portal

A secure, scalable, and performance‑optimized full‑stack web application designed to manage and showcase environmental monitoring and surveying products.

Project Overview

Tridel – Environmental Monitoring and Surveying Product Portal is a full‑stack web application that enables secure product browsing and management using JWT‑based authentication and role‑based access control (RBAC).

Users can register and log in to view available products.

Admin users have exclusive access to add, update, edit, and delete product details.

The project demonstrates modern enterprise‑level full‑stack development practices using Spring Boot and React.

Key Objectives

Secure access using JWT authentication

Role‑based authorization for Admin and User roles

Scalable and maintainable backend architecture

Optimized frontend performance and SEO

Clean UI with responsive design

Authentication & Authorization

JWT‑based authentication

Role‑based access control (Admin / User)

Stateless session management

Admin‑only access for product management APIs

Tools & Technologies
Development Tools

IntelliJ IDEA – Backend development and Spring Boot management

Visual Studio Code – Frontend development using React

XAMPP – Local server and MySQL database management

Git & GitHub – Version control and source code management

Backend Technologies

Java 17

Spring Boot 3 (Microservices‑oriented architecture)

Spring Security (JWT authentication & RBAC)

Hibernate / JPA (ORM)

RESTful APIs

Frontend Technologies

React.js

JavaScript (ES6+)

React Hooks

Bootstrap

HTML5 & CSS3

Database

MySQL – Relational database for user and product data

Default Ports
Service	Port
Backend (Spring Boot) : 8081
Frontend (React) : 5173
MySQL : 3306

Backend Setup (Spring Boot)

Navigate to the backend project directory:

cd tridel-product-portal-backend

Build the project:

mvn clean install

Run the application:

mvn spring-boot:run

Backend will start at: http://localhost:8081

Frontend Setup (React)

Navigate to the frontend directory:

cd tridel-product-portal-frontend

Install dependencies:

npm install

Start the React application:

npm run dev

Frontend will run at: http://localhost:5173

Application Architecture

Microservices‑oriented backend using Spring Boot

REST API communication between frontend and backend

Layered architecture (Controller, Service, Repository, DTO)

Centralized exception handling using GlobalExceptionHandler

Lazy data retrieval for optimized performance

Features
Backend

Secure CRUD operations for product management

JWT token validation and role enforcement

Global exception handling for consistent API responses

Lazy loading for optimized database access

Frontend

Product listing with pagination

Responsive UI for desktop and mobile devices

Reusable product card components

Search and filter products by type

Lazy loading of images for performance optimization

SEO optimization using meta tags and dynamic page titles

Performance & SEO

Lazy loading for images and large datasets

Optimized API calls using asynchronous handling

SEO‑friendly page titles and meta descriptions

Improved UX with pagination and responsive layouts

Exception Handling

Centralized GlobalExceptionHandler

Custom exception classes for business logic

Structured and consistent error response format

Project Highlights

Secure and scalable full‑stack architecture

Clean and maintainable codebase

Enterprise‑style authentication and authorization

Performance‑optimized frontend and backend

Real‑world application design approach

Conclusion

This project showcases a production‑ready full‑stack solution built with Spring Boot and React, demonstrating expertise in authentication, authorization, performance optimization, exception handling, responsive UI design, and modern software architecture.