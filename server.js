import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

app.get("/api/weather", async (req, res) => {
  try {
    const { city, lat, lon } = req.query;
    let url = "";

    if (city) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
    } else if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
    } else {
      return res.status(400).json({ error: "City or coordinates required" });
    }

   const response = await fetch(url);
const data = await response.json();
console.log("API Response:", data); 
if (!response.ok) {
  return res.status(response.status).json(data); 
}
res.json(data);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
