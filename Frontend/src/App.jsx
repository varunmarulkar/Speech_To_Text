import { useState } from "react";
import UploadAudio from "./Components/UploadAudio";
import Recorder from "./Components/Recorder";
import TranscriptionList from "./Components/TranscriptionList";

function App() {
  const [transcription, setTranscription] = useState("");
  const [audioFile, setAudioFile] = useState(null);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">

      {/* 2 Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LEFT SIDE */}
        <div className="flex flex-col gap-6">
          <h1 className="text-3xl font-bold">Speech-to-Text App</h1>

          {/* Upload Component */}
          <UploadAudio setTranscription={setTranscription} />

          {/* Recorder Component */}
          <Recorder setTranscription={setTranscription} />

          {/* Live Transcription Box */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h2 className="text-lg mb-3">Transcription:</h2>
            <p className="whitespace-pre-wrap text-gray-300">
              {transcription || "No transcription yet..."}
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <TranscriptionList />
        </div>

      </div>
    </div>
  );
}

export default App;