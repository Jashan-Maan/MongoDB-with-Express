const express = require("express");
const app = express();

require("dotenv").config();
const path = require("path");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const ExpressError = require("./ExpressError");

const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Mongoose Connection
async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
}
main()
  .then(() => {
    console.log("Connection successfull");
  })
  .catch((err) => console.log(err));

// Routes
app.get("/", (req, res) => {
  res.send("root is working");
});

app.get(
  "/chats",
  asyncWrap(async (req, res, next) => {
    let chats = await Chat.find();
    res.render("index", { chats });
  })
);

app.get("/chats/new", (req, res) => {
  // throw new ExpressError(404, "Page not found");
  res.render("new");
});

app.post(
  "/chats",
  asyncWrap(async (req, res, next) => {
    let { from, to, msg } = req.body;
    let chat = new Chat({
      from,
      to,
      msg,
      created_at: Date.now(),
    });
    await chat.save();
    res.redirect("/chats");
  })
);

function asyncWrap(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch((err) => next(err));
  };
}

// Show Route (New Route)
app.get(
  "/chats/:id",
  asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    if (!chat) {
      next(new ExpressError(404, "Chat not found"));
    }
    res.render("show", { chat });
  })
);

app.get(
  "/chats/:id/edit",
  asyncWrap(async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    if (!chat) {
      return res.send("No chat found");
    }
    res.render("edit", { chat });
  })
);

app.put(
  "/chats/:id",
  asyncWrap(async (req, res) => {
    let { id } = req.params;
    let { msg } = req.body;
    let chat = await Chat.findByIdAndUpdate(
      id,
      { msg },
      { runValidators: true, new: true }
    );
    if (!chat) {
      return res.send("No chat found");
    }
    console.log(chat);
    res.redirect("/chats");
  })
);

app.delete(
  "/chats/:id",
  asyncWrap(async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findByIdAndDelete(id);
    if (!chat) {
      return res.send("No chat found");
    }
    res.redirect("/chats");
  })
);

const handleValidationErr = (err) => {
  console.log("This was a validation error.please follow rules");
  console.dir(err.message);
  return err;
};

app.use((err, req, res, next) => {
  console.log(err.name);
  if (err.name === "ValidationError") {
    err = handleValidationErr(err);
  }
  next(err);
});

// Error Handler Middleware
app.use((err, req, res, next) => {
  let { status = 500, message = "Some Error Occured" } = err;
  res.status(status).send(message);
});

app.listen(PORT, (req, res) => {
  console.log("Server is running on port 3000");
});
