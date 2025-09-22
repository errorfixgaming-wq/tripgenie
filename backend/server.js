const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const authRoutes = require("./routesauth");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/auth", authRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// Simple AI Chatbot endpoint (demo: echoes message)
app.post('/api/chatbot', (req, res) => {
	const { message } = req.body;
	// Replace this with real AI logic or API call
	const response = `AI says: You said "${message}"`;
	res.json({ response });
});
