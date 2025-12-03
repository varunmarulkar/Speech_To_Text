import { useState } from "react";

export default function UploadAudio({ setTranscription }) {
  const [audioFile, setAudioFile] = useState(null);

  const handleFileChange = (e) => {
    setAudioFile(e.target.files[0]);
  };

  const uploadFile = async () => {
    if (!audioFile) return alert("Please upload a file");

    const formData = new FormData();
    formData.append("audio", audioFile);

    const res = await fetch("http://localhost:5000/api/upload-audio", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    console.log("UPLOAD RESPONSE:", data);

    // ==============================
    // FIX: SET TRANSCRIPTION HERE
    // ==============================
    setTranscription(data.data.transcription);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-xl w-full max-w-md">
      <h2 className="text-lg mb-3">Upload an Audio File</h2>

      <input type="file" accept="audio/*" onChange={handleFileChange} />

      <button
        onClick={uploadFile}
        className="mt-3 bg-blue-600 px-4 py-2 rounded-lg"
      >
        Upload & Transcribe
      </button>
    </div>
  );
}