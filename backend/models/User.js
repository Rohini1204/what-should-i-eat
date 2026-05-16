const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    recipeId: { type: String, required: true },
    title: { type: String, required: true },
    image: { type: String, default: "" },
    readyInMinutes: { type: Number, default: 0 },
    calories: { type: Number, default: 0 },
    cuisine: { type: String, default: "Mixed" }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
    preferences: {
      diet: { type: String, default: "balanced" },
      cuisine: { type: String, default: "Any" },
      budget: { type: String, default: "medium" },
      theme: { type: String, default: "dark" }
    },
    favorites: { type: [favoriteSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
