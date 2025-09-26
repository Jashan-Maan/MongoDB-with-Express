# MongoDB CRUD with Express

A simple CRUD (Create, Read, Update, Delete) application built with Node.js, Express, and MongoDB. This application demonstrates a basic web server that interacts with a MongoDB database to manage a collection of "chats".

## Features

- **Create**: Add new chats to the database.
- **Read**: View all chats.
- **Update**: Edit existing chats.
- **Delete**: Remove chats from the database.

## Technologies Used

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [EJS](https://ejs.co/) (for templating)
- [method-override](https://github.com/expressjs/method-override) (to use PUT and DELETE in HTML forms)
- [dotenv](https://github.com/motdotla/dotenv) (for environment variables)

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/en/download/)
- [MongoDB](https://www.mongodb.com/try/download/community)

## Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Jashan-Maan/MongoDB-with-Express.git
    cd MongoDB-with-Express
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root directory and add your MongoDB connection string:

    ```
    MONGO_URL="mongodb://127.0.0.1:27017/your-database-name"
    ```

4.  **Run the application:**

    To run the application with nodemon (restarts the server on file changes):

    ```bash
    npm start
    ```

    Alternatively, you can run it without nodemon:

    ```bash
    npm run dev
    ```

## Usage

Once the server is running, open your web browser and navigate to `http://localhost:3000` (or the port you have configured).

- The main page (`/chats`) will display all the chats.
- Click on "Add New Chat" to go to the `/chats/new` page and create a new chat.
- Each chat has an "Edit" button that takes you to the `/chats/:id/edit` page to update the chat.
- Each chat has a "Delete" button to remove the chat from the database.

## Folder Structure

```
.
├── .gitignore
├── index.js
├── init.js
├── package-lock.json
├── package.json
├── models/
│   └── chat.js
├── node_modules/
└── views/
    ├── edit.ejs
    ├── index.ejs
    └── new.ejs
```
