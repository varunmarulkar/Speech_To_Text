import { useEffect, useState } from "react";

function TranscriptionList() {
  const [history, setHistory] = useState([]);

  // Fetch all transcriptions from backend
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://localhost:5000/api/transcriptions");
        const result = await res.json();

        setHistory(result.data); // <-- important
      } catch (error) {
        console.log("Error fetching:", error);
      }
    }

    fetchData();
  }, []); // page load par ek baar fetch hoga

  return (
    <div className="w-full max-w-lg bg-gray-800 p-4 rounded">
      <h2 className="text-xl mb-4 font-semibold">Stored Transcriptions</h2>

      <ul className="space-y-3">
        {history.map((item) => (
          <li key={item._id} className="p-3 bg-gray-700 rounded">
            <p className="font-medium">{item.transcription}</p>
            <p className="text-xs text-gray-400 mt-1">
              {new Date(item.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TranscriptionList;