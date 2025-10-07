# The Global Chronicle - A Modern News Portal

**The Global Chronicle** is a full-stack web application that serves as a modern, dynamic news portal. It features a clean user interface for browsing articles, a robust user authentication system, and a dedicated admin dashboard for content management.

## Author & Assignment Information

*   **Author**: Kamran Zafar
*   **Project**: Created for a SMIT (Saylani Mass IT Training) program assignment.

---

## Features

*   **User Authentication**: Secure login and registration system using JWT (JSON Web Tokens).
*   **Role-Based Access**: Differentiates between regular users and administrators, with protected routes for admin-only sections.
*   **Dynamic Article Viewing**: Browse articles sorted by categories like "World News," "Technology," and "Sports."
*   **Featured Content**: A prominent section to highlight a featured article.
*   **Admin Dashboard**: A comprehensive dashboard for administrators to perform CRUD (Create, Read, Update, Delete) operations on articles.
*   **Responsive Design**: A mobile-first, responsive layout built with Tailwind CSS that looks great on all devices.
*   **Interactive Modals**: Seamless user experience for login, registration, and viewing article details.

---

## Technology Stack & Tools

This project leverages a modern technology stack to ensure a high-quality, scalable, and maintainable application.

### Frontend

| Technology          | Purpose                                                                                                                            | Reason for Choosing                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **React**           | A JavaScript library for building user interfaces.                                                                                 | Its component-based architecture allows for creating reusable UI elements, making the code modular and easy to manage. |
| **TypeScript**      | A superset of JavaScript that adds static typing.                                                                                  | To improve code quality, catch errors during development, and provide a better developer experience with autocompletion. |
| **Vite**            | A next-generation frontend build tool.                                                                                             | Chosen for its incredibly fast development server (using native ES modules) and optimized build process.        |
| **React Router**    | The standard library for routing in React.                                                                                         | Essential for handling navigation between different pages (e.g., Home, Admin Dashboard) in a single-page application. |
| **Tailwind CSS**    | A utility-first CSS framework.                                                                                                     | Allows for rapid UI development directly in the markup, ensuring a consistent design system without writing custom CSS. |

### Backend (Assumed Architecture)

| Technology          | Purpose                                                                                                                            |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Node.js/Express** | The frontend services are designed to communicate with a REST API, for which Node.js/Express is a common and powerful choice.      |
| **JWT**             | Used for creating secure, stateless authentication tokens. The frontend decodes these tokens to manage user sessions.                |

### External Services

| Service             | Purpose                                                                                                                            |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |

---

## Application Workflow

1.  **Guest User**: A user who is not logged in can visit the site, view the list of articles, and filter them by category. They can click "Read More" to view an article's full content. They have the option to `Login` or `Register`.
2.  **Registration**: A new user can create an account by providing a username and password.
3.  **Login**: An existing user logs in. The frontend receives a JWT from the backend, which is stored in `localStorage`. The application decodes this token to identify the user and their role (`user` or `admin`).
4.  **Authenticated User**: Once logged in, the user sees a personalized welcome message.
5.  **Admin User**: If the logged-in user has the `admin` role, an "Admin Dashboard" button appears in the header.
6.  **Admin Dashboard**: Clicking the button navigates the admin to the `/admin` route, which is protected. Here, the admin can:
    *   View all articles in a table.
    *   **Create** a new article using a form.
    *   **Update** an existing article.
    *   **Delete** an article.

---

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (v18 or later)
*   npm / yarn / pnpm
*   A running instance of the backend server.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/ScriptLab-hub/The-Global-Chronicle.git
    cd The-Global-Chronicle
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project by copying the example file.
    ```sh
    cp .env.example .env
    ```
    Now, open the `.env` file and add your actual API keys and backend URL:
    ```
    GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"
    VITE_API_BASE_URL="http://localhost:5000"
    ```

4.  **Run the development server:**
    This command will start the Vite development server, typically on `http://localhost:3000`.
    ```sh
    npm run dev
    ```

5.  **Ensure the backend is running:**
    For the application to function correctly (fetching articles, logging in), make sure the corresponding backend server is running on the URL specified in your `.env` file (`VITE_API_BASE_URL`).

---
