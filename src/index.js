const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
// const pdfParse = require("pdf-parse");
const PDFExtract = require('pdf.js-extract').PDFExtract;

const pdfExtract = new PDFExtract();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const upload = multer({ dest: "uploads/" });

app.get("/", (req, res) => res.send("hello world"));

app.post("/upload", upload.single("pdf"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  
  try {
    const dataBuffer = fs.readFileSync(req.file.path);

    const text = await pdfExtract.extractBuffer(dataBuffer) 
    console.log(text)

    fs.unlink(req.file.path)

    res.json({
      messaage: "File uploaded successfully",
      text: text.pages
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to parse PDF");
  }
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
