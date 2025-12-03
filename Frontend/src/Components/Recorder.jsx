import { useState, useRef } from "react";

function Recorder({ setTranscription }) {
  const [recording, setRecording] = useState(false);
  const [localTranscript, setLocalTranscript] = useState("");
  const mediaRecorderRef = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    mediaRecorderRef.current = new MediaRecorder(stream); // <-- FIXED

    audioChunks.current = [];

    mediaRecorderRef.current.ondataavailable = (e) => {
      audioChunks.current.push(e.data);
    };

    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(audioChunks.current, { type: "audio/webm" });

      console.log("BLOB SIZE:", blob.size); // THIS MUST BE > 1000

      const formData = new FormData();
      formData.append("audio", blob, "recording.webm");

      const res = await fetch("http://localhost:5000/api/upload-audio", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      const t = data?.data?.transcription || "No transcription found";
      setLocalTranscript(t);
      setTranscription(t);
    };

    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div>
      <h2>Voice Recorder</h2>

      {!recording ? (
        <button onClick={startRecording}>🎙️ Start Recording</button>
      ) : (
        <button onClick={stopRecording}>⛔ Stop Recording</button>
      )}

      <h3>Transcript:</h3>
      <p>{localTranscript}</p>
    </div>
  );
}

export default Recorder;
