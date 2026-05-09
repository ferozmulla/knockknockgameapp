# Knock Knock Joke Generator

A delightful, kid-friendly web application that generates entertaining knock knock jokes using AI. Built with a React frontend and a Node.js backend, it leverages the Gemini API to bring joy and laughter to children through interactive humor.

## 🚀 Live Demo

The application is deployed and live on:
- **Cloud Run (Full Stack)**: 👉 [Live App URL](https://test-joke-app-439242279983.us-central1.run.app)
- **GitHub Pages (Static Frontend)**: 👉 [GitHub Pages URL](https://ferozmulla.github.io/knockknockgameapp/)

## ✨ Features

- **Keyword-based Joke Generation**: Enter a topic (like "banana" or "space") to get a themed knock-knock joke.
- **Random Joke Generation**: Click "Surprise Me" for a random, child-friendly joke.
- **Emoji Integration**: Every joke comes with fun, relevant emojis.
- **Content Safety**: Strict filtering ensures all jokes are appropriate for children aged 5-12.
- **Wellness Limit**: Tracks jokes per session and suggests a break after 3 jokes to encourage balanced screen time.
- **Midnight Neon Theme**: A modern glassmorphism aesthetic against a cinematic dark backdrop, using the Fredoka font for readability and warmth.

## 🛠️ Technology Stack

- **Frontend**: React (built with Vite), Vanilla CSS (Glassmorphism).
- **Backend**: Node.js with Express.
- **AI Integration**: Google Gen AI SDK (`@google/genai`) with Gemini 2.5 Flash.
- **Hosting**: Google Cloud Run.

## 💻 Local Development Setup

To run the project locally, you need to start both the backend and the frontend.

### Prerequisites

- Node.js installed.
- A Gemini API key.

### 1. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```
4. Start the backend server:
   ```bash
   node index.js
   ```
   The server will run on `http://localhost:3001`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. Open the displayed URL (usually `http://localhost:5173` or `http://localhost:5174`) in your browser.

## 🐳 Docker Deployment

You can also run the entire application using Docker, or deploy it to Cloud Run using the provided `Dockerfile`.

To build the image locally:
```bash
docker build -t knock-knock-joke-generator .
```

To run the container:
```bash
docker run -p 3001:3001 -e GEMINI_API_KEY=your_api_key knock-knock-joke-generator
```
The app will be accessible at `http://localhost:3001`.

## 📜 License

This project is for educational purposes.
