import { useEffect, useState } from "react";
import axios from "axios";

const BIN_URL = import.meta.env.VITE_JSONBIN_URL;
const API_KEY = import.meta.env.VITE_JSONBIN_KEY;

export default function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  // ✅ Fetch notes when the app loads
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get(BIN_URL, {
          headers: { "X-Master-Key": API_KEY },
        });
        const data = res.data?.record?.notes || [];
        setNotes(data);
        console.log("✅ Notes loaded:", data);
      } catch (err) {
        console.error("❌ Error fetching notes:", err.response?.data || err);
      }
    };
    fetchNotes();
  }, []);

  // ✅ Add note to local state
  const addNote = () => {
    if (!newNote.trim()) return;
    setNotes([...notes, newNote]);
    setNewNote("");
  };

  // ✅ Save notes to JSONBin
  const saveNotes = async () => {
    try {
      const payload = { notes };
      const res = await axios.put(BIN_URL, payload, {
        headers: {
          "Content-Type": "application/json",
          "X-Master-Key": API_KEY,
        },
      });
      console.log("✅ Saved:", res.data);
      alert("Notes saved successfully!");
    } catch (error) {
      console.error("❌ Error saving notes:", error.response?.data || error);
      alert("Failed to save notes. Check console for details.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 to-blue-50 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">📝 NoteSpace</h1>

      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md space-y-4">
        <div className="flex gap-2">
          <input
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Write a note..."
            className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          />
          <button
            onClick={addNote}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {notes.map((note, idx) => (
            <li
              key={idx}
              className="p-3 bg-blue-50 rounded-lg border border-blue-200"
            >
              {note}
            </li>
          ))}
        </ul>

        <button
          onClick={saveNotes}
          className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Save to Cloud
        </button>
      </div>
    </div>
  );
}
