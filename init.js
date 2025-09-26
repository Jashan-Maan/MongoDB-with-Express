const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
require("dotenv").config();

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
}
main()
  .then(() => {
    console.log("Connection successfull");
  })
  .catch((err) => console.log(err));

let chats = [
  {
    from: "Neha",
    to: "Priya",
    msg: "Send me your exam sheets",
    created_at: new Date(),
  },
  {
    from: "Rohan",
    to: "Priya",
    msg: "Hey, are you coming to the cafe today?",
    created_at: new Date(),
  },
  {
    from: "Priya",
    to: "Rohan",
    msg: "Yes! I'll be there around 6 PM.",
    created_at: new Date(),
  },
  {
    from: "Arjun",
    to: "Meera",
    msg: "Did you finish the presentation slides?",
    created_at: new Date(),
  },
  {
    from: "Meera",
    to: "Arjun",
    msg: "Almost done, just adding the final summary.",
    created_at: new Date(),
  },
  {
    from: "Vikram",
    to: "Ananya",
    msg: "Happy Birthday! 🎉 Hope you have a great day!",
    created_at: new Date(),
  },
  {
    from: "Ananya",
    to: "Vikram",
    msg: "Thank you so much, Vikram! 😊",
    created_at: new Date(),
  },
  {
    from: "Sunita",
    to: "Aditya",
    msg: "Can you please send me the notes from yesterday's class?",
    created_at: new Date(),
  },
  {
    from: "Aditya",
    to: "Sunita",
    msg: "Sure, I'm sending them to you on WhatsApp.",
    created_at: new Date(),
  },
];

Chat.insertMany(chats);
