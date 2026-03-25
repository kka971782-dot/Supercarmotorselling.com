const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// 1. Middleware
app.use(cors());
app.use(bodyParser.json());

// 2. Connect to MongoDB Atlas
// REPLACE <db_password> below with your actual database user password!
const atlasURI =
  "mongodb+srv://khthy1867_db_user:0PZiJfGNRNGPy0la@myfirstdb.vrl76tj.mongodb.net/CarGenZ?retryWrites=true&w=majority&appName=MyFirstDB";

mongoose
  .connect(atlasURI)
  .then(() => console.log("✅ Successfully connected to MongoDB Atlas!"))
  .catch((err) => console.log("❌ Cloud Connection Error:", err));

// 3. Create a "Schema"
const inquirySchema = new mongoose.Schema({
  vehicle: String,
  country: String,
  fullName: String,
  phone: String,
  date: { type: Date, default: Date.now },
});

const Inquiry = mongoose.model("Inquiry", inquirySchema);

// 4. The "Route"
app.post("/api/inquiry", async (req, res) => {
  try {
    const newInquiry = new Inquiry(req.body);
    await newInquiry.save();
    console.log("📩 New Inquiry Saved to Cloud:", req.body);
    res.status(201).json({ message: "Success! Data saved to Atlas." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save data" });
  }
});

// 5. Start the Server
app.listen(PORT, () => {
  console.log(`🚀 Server is flying on http://localhost:${PORT}`);
});
