require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const MongoStore = require("connect-mongo");

const connectDB = require("./backend/config/db");
const pageRoutes = require("./backend/routes/pageRoutes");
const authRoutes = require("./backend/routes/authRoutes");
const recipeRoutes = require("./backend/routes/recipeRoutes");
const favoriteRoutes = require("./backend/routes/favoriteRoutes");
const userRoutes = require("./backend/routes/userRoutes");
const aiRoutes = require("./backend/routes/aiRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

const sessionConfig = {
  secret: process.env.SESSION_SECRET || "development_secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7
  }
};

if (process.env.MONGO_URI) {
  sessionConfig.store = MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: "sessions"
  });
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session(sessionConfig));

app.use("/static", express.static(path.join(__dirname, "static")));

app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

app.use("/", pageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/user", userRoutes);
app.use("/api/ai", aiRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Something went wrong. Please try again."
  });
});

app.listen(PORT, () => {
  console.log(`What Should I Eat? is running on http://localhost:${PORT}`);
});
