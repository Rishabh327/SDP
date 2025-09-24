import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

// Create an Express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Set the port from environment variables or default to 7000
const PORT = process.env.PORT || 7000;

// Get the MongoDB connection URL from environment variables
const MONGO_URI = process.env.MONGO_URI;

// Check if Mongo URI exists
if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env file");
  process.exit(1); // Exit app
}

// Connect to MongoDB and start the server
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Database connected successfully.");
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
  });

  //define user schema
const userSchema = new mongoose.Schema({
  name : String,
  age : Number,
  class : String,
  subject : String
})
// Create a Mongoose model called "UserModel" based on the userSchema
const UserModel = mongoose.model("sectiond", userSchema, "sectiond");

//Route to get the users -
app.get("/getUsers", async (req, res) => {
  // Await fetching all user data from the database using the UserModel
  const userData = await UserModel.find();
  // Send the user data as a JSON response
  res.json(userData);
});