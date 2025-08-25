# i_need Project - LLM Development Guide

## Purpose of this Document
This document serves as a comprehensive guide for an AI/LLM developer to understand the current state, overall goals, and detailed next steps for the `i_need` project. It aims to provide all necessary context to seamlessly pick up development from where the previous iteration left off.

## Overall Project Goals
The overarching goals for this project are:

1.  **Robust, Mocked Frontend:** Develop a fully functional and well-tested frontend user interface that initially operates entirely on mocked data. This allows for independent frontend development and comprehensive UI/UX testing without immediate backend dependencies.
2.  **Scalable Backend API & Data Model:** Design and implement a robust backend API layer, coupled with a well-structured PostgreSQL data model, to support all frontend functionalities.
3.  **Seamless Integration:** Connect the developed frontend to the new backend APIs, replacing mocked data with real data interactions.
4.  **Continuous Visual Testing & Deployment:** Establish a development workflow that enables continuous visual testing of the UI after each significant change. This will be facilitated by Dockerizing the frontend application, allowing for easy spin-up and verification of changes in a consistent environment.

## Current Project State

The project is a Next.js application with a pre-existing directory structure. Key observations:

*   **Frontend Framework:** Next.js (React, TypeScript).
*   **Existing Pages:** The `app/` directory contains various page structures for different sections like `admin`, `book`, `browse`, `checkout`, `messages`, `my-bookings`, `sign-in`, `sign-up`, and `vendor`.
*   **Components:** A `components/` directory with shared UI components, including a `ui/` sub-directory for Shadcn UI components.
*   **API Routes:** Initial Next.js API routes are present under `app/api/` for `bookings`, `messages`, and `vendors`, indicating the intended backend structure.
*   **Testing Setup:** Jest configuration (`jest.config.ts`, `jest.setup.ts`) and example tests (`app/browse/page.test.tsx`, `components/vendor-card.test.tsx`) are in place, suggesting a commitment to testing.
*   **Configuration Files:** Standard Next.js, ESLint, PostCSS, and TypeScript configurations are present.
*   **Context Files:** `README.md`, `gemini.md`, and `MVP.md` provide additional project context and requirements.

## Technology Stack

*   **Frontend:** Next.js (React, TypeScript)
*   **Backend:** Next.js API Routes (TypeScript) - *This choice leverages the existing Next.js setup for a unified full-stack approach.*
*   **Database:** PostgreSQL
*   **ORM/Database Client:** Prisma (recommended for its type safety and ease of use with Next.js/TypeScript)
*   **Containerization:** Docker, Docker Compose
*   **Testing:** Jest, React Testing Library

## Development Philosophy

*   **Frontend-First with Mocking:** Prioritize completing the UI/UX with mocked data to ensure a solid user experience before backend integration.
*   **Test-Driven Development (TDD):** Where applicable, write tests before implementing features, especially for critical logic and API endpoints.
*   **Visual Verification:** Regularly build and run the Dockerized frontend to visually inspect and confirm changes.
*   **Convention Adherence:** Strictly follow existing code style, naming conventions, and architectural patterns established in the project.
*   **Modularity:** Design components and functions to be reusable and maintainable.
*   **Clear Communication:** If any part of the task is unclear or ambiguous, the LLM must ask clarifying questions before proceeding.

## Detailed Next Steps for the LLM

### Phase 1: Frontend Development (Mocked Data)

**Objective:** Complete the entire frontend UI/UX for all existing pages, ensuring it functions correctly with mocked data. Establish a robust testing suite for the frontend.

1.  **UI Completion & Refinement:**
    *   Review all pages under `app/` (e.g., `admin`, `book`, `checkout`, `messages`, `my-bookings`, `sign-in`, `sign-up`, `vendor` sections) and identify any incomplete UI elements or missing pages based on the `MVP.md` or implied functionality.
    *   Implement the remaining UI components and page layouts, adhering to the existing design patterns and component usage (e.g., `components/ui`).
    *   Ensure responsive design and accessibility best practices are followed.

2.  **Mocking Strategy Implementation:**
    *   Develop a comprehensive mocking strategy for all API calls the frontend will eventually make. This can involve:
        *   **MSW (Mock Service Worker):** Recommended for realistic network mocking in development and testing environments.
        *   **Local JSON Files:** Simple JSON files that export mock data for direct import into components/pages.
        *   **Context API/Zustand/Redux:** For managing global mocked state if complex interactions are required.
    *   Integrate the chosen mocking solution into the Next.js application so that the frontend can be fully interactive without a live backend.

3.  **Frontend Testing:**
    *   **Unit Tests:** Write comprehensive unit tests for all new and existing React components (e.g., components in `components/` and `components/ui`). Focus on component rendering, props handling, and isolated logic.
    *   **Integration Tests:** Develop integration tests for page-level interactions and data flows (e.g., user sign-up flow, booking process). Use `app/browse/page.test.tsx` as a reference for page testing.
    *   Ensure all frontend tests pass consistently.

4.  **Frontend Dockerfile Creation/Update:**
    *   Create a `Dockerfile` in the project root (or a dedicated `frontend/` directory if preferred, but keep it simple for now) that builds the Next.js application.
    *   The `Dockerfile` should:
        *   Use a suitable Node.js base image.
        *   Copy `package.json` and `package-lock.json` and install dependencies.
        *   Copy the rest of the application code.
        *   Build the Next.js application (`npm run build`).
        *   Serve the built application (e.g., using `npm start` or a dedicated web server like `serve`).
    *   **Instructions for Visual Testing:** Provide clear, concise instructions within this `LLM_GUIDE.md` on how to:
        *   Build the Docker image (e.g., `docker build -t i_need-frontend .`).
        *   Run the Docker container (e.g., `docker run -p 3000:3000 i_need-frontend`).
        *   Access the application in the browser (e.g., `http://localhost:3000`).

### Phase 2: Backend API & Data Model Implementation (PostgreSQL)

**Objective:** Implement the backend API endpoints using Next.js API Routes and design/integrate the PostgreSQL database schema.

1.  **PostgreSQL Data Model Design:**
    *   Based on the existing API routes (`app/api/bookings`, `app/api/messages`, `app/api/vendors`, `app/api/vendors/[id]`), design the detailed PostgreSQL schema.
    *   Define tables (e.g., `users`, `vendors`, `bookings`, `messages`, `services`), columns, data types, primary keys, foreign keys, and relationships.
    *   Consider necessary fields for authentication (e.g., hashed passwords for users/vendors).
    *   Document the schema design (e.g., in a `schema.sql` file or a dedicated section in this guide).

2.  **Prisma Setup & Integration:**
    *   Install Prisma (`npm install prisma --save-dev` and `npm install @prisma/client`).
    *   Initialize Prisma (`npx prisma init`).
    *   Configure the `schema.prisma` file with the designed PostgreSQL data model.
    *   Generate Prisma client (`npx prisma generate`).
    *   Set up database connection string in `.env`.
    *   Run migrations (`npx prisma migrate dev --name initial_setup`).

3.  **Backend API Implementation (Next.js API Routes):**
    *   Implement the full CRUD (Create, Read, Update, Delete) operations for `bookings`, `messages`, and `vendors` using the existing `app/api` route structure.
    *   Each API route (`route.ts`) should interact with the PostgreSQL database via Prisma.
    *   Implement necessary request validation and error handling for all API endpoints.
    *   Consider implementing basic authentication/authorization middleware for protected routes (e.g., for vendor-specific actions or admin functionalities).

4.  **Backend API Testing:**
    *   Write unit and integration tests for all backend API endpoints. These tests should interact with the database (potentially using a separate test database or transaction rollback for isolation).
    *   Ensure all backend tests pass.

### Phase 3: Frontend-Backend Integration

**Objective:** Replace the mocked frontend data with actual API calls to the newly implemented backend.

1.  **API Client Integration:**
    *   Modify frontend components and pages to fetch, send, and update data using the backend API endpoints.
    *   Use a library like `SWR` or `React Query` for data fetching and caching, or simple `fetch` API calls.
    *   Handle loading states, error states, and optimistic UI updates where appropriate.

2.  **Authentication Flow Integration:**
    *   Integrate the sign-in and sign-up forms (`components/sign-in-form.tsx`, `components/sign-up-form.tsx`) with the backend authentication API.
    *   Manage user sessions (e.g., using NextAuth.js if applicable, or simple JWTs stored in cookies).
    *   Implement protected routes on the frontend based on user authentication status.

3.  **End-to-End (E2E) Testing:**
    *   Introduce E2E tests (e.g., using Playwright or Cypress) to verify the complete application flow, from frontend interaction to backend data persistence.

### Phase 4: Continuous Integration & Deployment (Docker Compose)

**Objective:** Create a `docker-compose.yml` file to orchestrate the entire application stack (frontend, backend, database) for easy local development and testing.

1.  **Docker Compose Configuration:**
    *   Create a `docker-compose.yml` file in the project root.
    *   Define services for:
        *   **`frontend`:** Using the `Dockerfile` created in Phase 1.
        *   **`backend`:** (If the backend logic grows beyond Next.js API routes into a separate service, otherwise Next.js API routes are part of the `frontend` service). If separate, create a `Dockerfile` for the backend.
        *   **`db`:** A PostgreSQL service, configured with persistent volumes for data.
    *   Configure network connections between services (e.g., frontend connecting to backend, backend connecting to database).
    *   Set up environment variables for database connection strings and other configurations.

2.  **Instructions for Full Stack Spin-up:**
    *   Provide clear instructions within this `LLM_GUIDE.md` on how to:
        *   Start the entire application stack: `docker-compose up --build`.
        *   Stop the application: `docker-compose down`.
        *   Access the frontend and verify backend connectivity.

## Important Considerations for the LLM

*   **Code Style & Conventions:** Always adhere to the existing TypeScript, React, and Next.js coding standards, formatting, and file structure.
*   **Error Handling:** Implement robust error handling on both the frontend (user-friendly messages) and backend (logging, appropriate HTTP status codes).
*   **Security:** Pay attention to security best practices, including input validation, sanitization, proper authentication/authorization, and protection against common web vulnerabilities.
*   **Performance:** Optimize for performance where necessary, especially for data fetching and rendering large lists.
*   **Documentation:** Keep this `LLM_GUIDE.md` updated with any significant architectural decisions or changes.
*   **Communication:** If any task is ambiguous, or if there are multiple valid approaches, always ask for clarification before proceeding with implementation.