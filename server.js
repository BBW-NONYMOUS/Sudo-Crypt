import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Fix dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Enable CORS for frontend requests
app.use(cors());
app.use(express.json());

// Define uploads directory path
const uploadDir = path.join(__dirname, "uploads");

// 🧱 Ensure uploads folder exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("✅ Created uploads directory:", uploadDir);
}

// 🧩 Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// 📤 Upload route
app.post("/upload", upload.single("image"), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    res.json({
      message: "✅ File uploaded successfully",
      filePath: `/uploads/${req.file.filename}`,
      filename: req.file.filename,
    });
  } catch (err) {
    console.error("❌ Upload error:", err);
    res.status(500).json({ error: "File upload failed" });
  }
});

// 🌐 Serve uploads statically (for frontend image access)
app.use("/uploads", express.static(uploadDir));

// 🧩 Simple route for testing
app.get("/", (req, res) => {
  res.send("✅ Server running and ready to upload images!");
});

// 🚀 Start server
app.listen(PORT, () => console.log(` Server running at http://localhost:${PORT}`));
