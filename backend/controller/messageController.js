import Message from "../models/messageModel.js";

const sendMessage = async (req, res) => {
  try {
    const { text, chatId, senderId, image } = req.body;

    if (!text || !chatId || !senderId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const message = await Message.create({
      chatId,
      senderId,
      text,
      image,
    });

    res.status(201).json(message);
  } catch (error) {
    console.error("Error sending message:", error.message);
    res.status(500).json({ error: error.Message });
  }
};

export { sendMessage };
