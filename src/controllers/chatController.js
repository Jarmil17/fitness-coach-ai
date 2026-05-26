const rateLimit = require("express-rate-limit");

const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many chat requests. Please try again shortly.",
  },
});

const chat = asyncHandler(async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new ApiError(500, "Server misconfigured: GROQ_API_KEY is missing");
  }

  const { messages } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    throw new ApiError(400, "messages must be a non-empty array");
  }

  let trimmedMessages = messages;
  if (messages.length > 9) {
    const systemPrompt = messages[0]?.role === "system" ? [messages[0]] : [];
    trimmedMessages = [...systemPrompt, ...messages.slice(-8)];
  }

  const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL || "llama-3.3-70b-versatile",
      messages: trimmedMessages,
      temperature: 0.7,
    }),
  });

  const responseData = await groqResponse.json();

  if (!groqResponse.ok) {
    throw new ApiError(
      groqResponse.status,
      responseData?.error?.message || "Groq API request failed"
    );
  }

  res.status(200).json(responseData);
});

module.exports = {
  chat,
  chatLimiter,
};
