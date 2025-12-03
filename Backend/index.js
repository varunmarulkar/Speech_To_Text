import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import mongoose from "mongoose";
import AudioModel from "./Models/AudioModel.js";
import fs from "fs";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MULTER
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, `${Date.now()}.webm`)
});
const upload = multer({ storage });

const DEEPGRAM_KEY = process.env.DEEPGRAM_API_KEY;

// ================== UPLOAD AUDIO ==================
app.post("/api/upload-audio", upload.single("audio"), async (req, res) => {
  try {
    console.log("Received:", req.file);

    const audioBuffer = fs.readFileSync(req.file.path);

    // Deepgram request
    const dgResp = await fetch(
      "https://api.deepgram.com/v1/listen?model=nova-2-general&smart_format=true",
      {
        method: "POST",
        headers: {
          Authorization: `Token ${DEEPGRAM_KEY}`,
          "Content-Type": "audio/webm"
        },
        body: audioBuffer
      }
    );

    const dgJson = await dgResp.json();

    console.log(
      "CHANNEL:",
      JSON.stringify(dgJson?.results?.channels?.[0], null, 2)
    );

    const transcript =
      dgJson?.results?.channels?.[0]?.alternatives?.[0]?.transcript ||
      dgJson?.results?.channels?.[0]?.alternatives?.[0]?.paragraphs?.transcript ||
      "";

    const saved = await AudioModel.create({
      fileName: req.file.filename,
      filePath: req.file.path,
      transcription: transcript
    });

    res.json({ message: "Transcription complete", data: saved });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err });
  }
});

// ================== GET ALL ==================
app.get("/api/transcriptions", async (req, res) => {
  const list = await AudioModel.find().sort({ createdAt: -1 });
  res.json({ message: "All transcriptions", data: list });
});

app.listen(5000, () => console.log("server running on 5000"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("database connected"))
  .catch(() => console.log("db connection failed"));
