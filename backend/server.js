import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv"; 

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Define the model
 const quote = new mongoose.Schema({
    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 1
    }
 }, {timestamps:true});

const Quote = mongoose.model("Quote", quote);

// Get API status
app.get("/", (req, res) => {
  res.send("Hello guys I love you more...");
});

// Get all quotes
app.get("/api/quotes", async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
  } catch (error) {
    console.error("Error fetching quotes:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Post quotes
app.post("/api/quotes", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Quote text is required" });
    }
    const createdQuote = await new Quote({ text: text.trim() }).save();
    res.status(201).json(createdQuote);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// put (Update)
app.put("/api/quotes/:id", async (req, res) => {
  try {
    const { text } = req.body;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid quote ID" });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Quote text is required" });
    }

    const updatedQuote = await Quote.findByIdAndUpdate(id, { text: text.trim() }, { new: true });
    if (!updatedQuote) {
      return res.status(404).json({ error: "Quote not found" });
    }
    res.json(updatedQuote);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete
app.delete("/api/quotes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid quote ID" });
    }
    const deletedQuote = await Quote.findByIdAndDelete(id);
    if (!deletedQuote) {
      return res.status(404).json({ error: "Quote not found" });
    }
    res.json({ message: "Quote deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Connecting mongodb
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log("MongoDB connected");
})
.catch((err) => {
  console.error("MongoDB connection error:", err);
});

// port connection
app.listen(port, () => {
  console.log(`Server is running on https://localhost:${port}`);
});
