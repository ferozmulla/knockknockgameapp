# Knock Knock Joke Generator - Implementation Plan

Create a delightful, kid-friendly "Knock Knock Joke Generator" web application using React, Node.js, and an LLM.

## User Review Required

> [!IMPORTANT]
> Please review the choice of LLM (Gemini recommended) and the plan for API key management.

## Open Questions

- **LLM Preference**: Do you have a preference for which LLM service to use? I recommend using the Gemini API.
- **API Key**: We will need an API key for the LLM. I plan to use an environment variable on the backend to keep it secure.

## Visual Design Guidance

We are using the **Midnight Neon** theme from the selected Stitch project.

### Theme: Midnight Neon
- **Aesthetic**: Modern Glassmorphism set against a cinematic dark backdrop.
- **Colors**:
  - Background: Deep midnight blue (`#0b1326`)
  - Primary Action: Electric Purple (`#a855f7`)
  - Secondary/Indicators: Cyan (`#22d3ee`)
  - Success States: Lime (`#84cc16`)
- **Typography**: **Fredoka** font family (rounded terminals, warm, highly legible).
- **Key Principles**: Glassmorphism, light-based elevation (glows instead of shadows), generous safe zones, rounded shapes (16px to 24px radius).

## Proposed Changes

Since the workspace is currently empty, I will be initializing a new project structure.

### Project Structure

I propose a split frontend/backend structure:
- `frontend/`: React application (built with Vite for a fast development experience).
- `backend/`: Node.js application with Express to handle API requests and secure LLM communication.

### [NEW] [frontend](file:///Users/ferozmulla/Desktop/smart-coder/test-joke-app/frontend)
- Initialize with Vite.
- Components for Header, Input, Buttons, Joke Display, and Wellness Message.
- State management for joke count and session tracking (using `localStorage`).

### [NEW] [backend](file:///Users/ferozmulla/Desktop/smart-coder/test-joke-app/backend)
- Express server.
- Endpoints:
  - `POST /api/jokes/generate` (Keyword based)
  - `POST /api/jokes/random`
- Integration with LLM (e.g., Gemini API).

## Verification Plan

### Automated Tests
- I will add unit tests for the frontend components and backend API routes if feasible and requested.

### Manual Verification
- Test joke generation with and without keywords.
- Verify the 3-joke limit and wellness message display.
- Verify input validation (single word only).
