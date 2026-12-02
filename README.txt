EBD-BNB — Lab 6

PROJECT STRUCTURE
- backend/: Express API, MongoDB connection, models, controllers, and routes
- frontend/: React/Vite listings interface
- .env: local MongoDB credentials (keep private)

BACKEND SETUP
1. If you do not already have a root .env file, copy .env.example to .env and
   replace the placeholders with your Atlas values.
2. From the project root, run: npm install
3. Start the API with: npm run dev
4. The API is available at http://localhost:3000/api/listings

Alternatively, run npm install and npm run dev from backend/. The backend
scripts read the root .env file.

FRONTEND SETUP
1. In a separate terminal, run: cd frontend
2. Install dependencies with: npm install
3. Start Vite with: npm run dev
4. Open the local URL printed by Vite.

The frontend currently uses the sample listings in its source code and does not
need the backend to run. Each listing has its own Save button state.
