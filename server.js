const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const urlDatabase = {};

function generateShortId() {
  return Math.random()
    .toString(36)
    .substring(2, 8);
}

app.post("/shorten", (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({
      message: "URL is required",
    });
  }

  const shortId = generateShortId();

  urlDatabase[shortId] = longUrl;

  res.json({
    shortUrl: `http://localhost:5000/${shortId}`,
  });
});

app.get("/:shortId", (req, res) => {
  const { shortId } = req.params;

  const originalUrl =
    urlDatabase[shortId];

  if (!originalUrl) {
    return res.status(404).send(
      "URL not found"
    );
  }

  res.redirect(originalUrl);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});