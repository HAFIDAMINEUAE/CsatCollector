const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");
const { buildFeedbackItem, validatePayload } = require("./feedback");
const { appendFeedback } = require("./localStore");

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/feedback", async (req, res) => {
  const payload = req.body || {};
  const missingFields = validatePayload(payload);

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: `Missing required fields: ${missingFields.join(", ")}`,
    });
  }

  try {
    const item = buildFeedbackItem(payload, randomUUID());
    await appendFeedback(item);
    return res.status(201).json({ message: "Feedback stored", id: item.feedbackId });
  } catch (error) {
    console.error("Local submission error", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(port, () => {
  console.log(`Local CSAT API running on http://localhost:${port}`);
});
