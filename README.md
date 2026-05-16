# What Should I Eat?

Modern full-stack meal discovery web app built with `Node.js`, `Express`, `MongoDB`, `Spoonacular`, and `Gemini API`. It includes authentication, recipe discovery, ingredient search, random meal roulette, favorites, profile preferences, and an AI Chef assistant.

## Features

- Multi-page responsive frontend with separate HTML, CSS, and JavaScript files for each page
- Express backend with modular REST API routes
- MongoDB-powered authentication, sessions, profile preferences, and favorites
- Spoonacular recipe discovery, recipe details, ingredient search, and random meals
- Gemini AI Chef backend integration using secure environment variables
- Dark/light mode, glassmorphism cards, loading states, skeleton UI, and toast notifications

## Tech Stack

- Frontend: `HTML`, `CSS`, `JavaScript`
- Backend: `Node.js`, `Express`
- Database: `MongoDB`, `Mongoose`
- Auth/session: `express-session`, `connect-mongo`
- APIs: `Spoonacular API`, `Gemini API via Google AI Studio`

## Project Structure

```text
project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── aiRoutes.js
│   │   ├── authRoutes.js
│   │   ├── favoriteRoutes.js
│   │   ├── pageRoutes.js
│   │   ├── recipeRoutes.js
│   │   └── userRoutes.js
│   └── services/
│       ├── geminiService.js
│       └── spoonacularService.js
├── static/
│   ├── css/
│   ├── images/
│   └── js/
├── templates/
│   ├── ai-chef.html
│   ├── favorites.html
│   ├── index.html
│   ├── login.html
│   ├── meal.html
│   ├── profile.html
│   └── signup.html
├── .env.example
├── package.json
├── README.md
└── server.js
```

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Create a `.env` file in the project root based on `.env.example`.

```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/what-should-i-eat
SESSION_SECRET=change_this_to_a_long_random_secret
SPOONACULAR_API_KEY=your_spoonacular_api_key
GEMINI_API_KEY=your_google_ai_studio_gemini_api_key
```

### 3. Start MongoDB

Use either:

- A local MongoDB server
- MongoDB Atlas

If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 4. Run the app

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## API Setup

### Spoonacular API

1. Create an account at `https://spoonacular.com/food-api`
2. Generate your API key
3. Add it to `.env` as `SPOONACULAR_API_KEY`

### Gemini API with Google AI Studio

1. Open `https://aistudio.google.com/`
2. Create or copy your Gemini API key
3. Add it to `.env` as `GEMINI_API_KEY`

Important:

- The Gemini key is used only on the backend
- It is never exposed in frontend JavaScript
- Requests are handled through `/api/ai/chef`

## Main Routes

### Frontend pages

- `/` home page
- `/login`
- `/signup`
- `/favorites`
- `/profile`
- `/meal?id=<recipeId>`
- `/ai-chef`

### Backend API routes

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/session`
- `GET /api/recipes/discover`
- `GET /api/recipes/ingredients`
- `GET /api/recipes/random`
- `GET /api/recipes/:id`
- `GET /api/favorites`
- `POST /api/favorites`
- `DELETE /api/favorites/:recipeId`
- `GET /api/user/profile`
- `PUT /api/user/preferences`
- `POST /api/ai/chef`

## Environment Notes

- If `SPOONACULAR_API_KEY` is missing, the app falls back to mock recipe data
- If `GEMINI_API_KEY` is missing, AI Chef falls back to built-in meal suggestions
- If `MONGO_URI` is missing, session and database-backed features will not persist correctly

## Deployment Guide

### Deploy to Render

1. Push this project to GitHub
2. Create a new `Web Service` in Render
3. Connect your GitHub repository
4. Use these settings:

- Build Command: `npm install`
- Start Command: `npm start`

5. Add environment variables in Render:

- `PORT`
- `NODE_ENV=production`
- `MONGO_URI`
- `SESSION_SECRET`
- `SPOONACULAR_API_KEY`
- `GEMINI_API_KEY`

6. Deploy the service

Recommended:

- Use MongoDB Atlas for the production database
- Set a long random `SESSION_SECRET`

### Deploy to another Node host

1. Install dependencies
2. Set the same environment variables
3. Start with `npm start`
4. Point your domain or service URL to the app

## GitHub Push Instructions

```bash
git init
git add .
git commit -m "Build What Should I Eat full-stack app"
git branch -M main
git remote add origin https://github.com/your-username/your-repo-name.git
git push -u origin main
```

## Beginner Notes

- Shared UI shell logic lives in `static/js/app.js` and `static/js/components.js`
- API calls are centralized in `static/js/api.js`
- Each page has its own HTML, CSS, and JavaScript entry file
- Backend services are split by responsibility for easier scaling

## Future Improvements

- Add Google login with Passport.js or Firebase Auth
- Add pagination and recent AI Chef history
- Add meal plan calendar and grocery list generation
- Add tests for API routes and frontend interactions
