const express = require("express");
const multer = require("multer");
const mongoose = require("mongoose");
const path = require("path");
const User = require("./models/User");

const app = express();
app.use(express.json());

// Connect DB
mongoose.connect("mongodb://127.0.0.1:27017/fileUploadDemo")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique file name
  }
});

// File filter for images only
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (ext) {
    cb(null, true);
  } else {
    cb(new Error("Only image files allowed"), false);
  }
};

// Max file size 2MB
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter
});

// Public folder for accessing images
app.use("/uploads", express.static("uploads"));

// Upload Route
app.post("/uploadProfile", upload.single("profileImage"), async (req, res) => {
  try {
    const newUser = new User({
      name: req.body.name,
      profileImage: `/uploads/${req.file.filename}` // Accessible URL
    });

    await newUser.save();
    res.json({ 
      message: "Image uploaded successfully",
      data: newUser 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => console.log("Server started on port 5000"));


/////////////////

const multer = require("multer");
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), (req, res) => {
  res.send("File uploaded successfully!");
});

// •	.single("file") → one file
// •	.array("files", 5) → multiple files
// •	.fields() → multiple field uploads

