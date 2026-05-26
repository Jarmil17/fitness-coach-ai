const express = require("express");

const { chat, chatLimiter } = require("../controllers/chatController");

const router = express.Router();

router.post("/", chatLimiter, chat);

module.exports = router;
