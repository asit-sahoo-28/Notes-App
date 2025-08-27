import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import NotesModel from "./NotesModel";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isModelOpen, setIsModelOpen] = useState(false);
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const search = queryParams.get("search") || "";

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const { data } = await axios.get("/api/notes", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const filtered = search
          ? data.filter(
              (note) =>
                note.title.toLowerCase().includes(search.toLowerCase()) ||
                note.description.toLowerCase().includes(search.toLowerCase())
            )
          : data;

        setNotes(filtered);
      } catch (error) {
        console.error("Fetch notes error:", error);
      }
    };

    fetchNotes();
  }, [search]);

  const handleSave = (savedNote) => {
    setNotes((prevNotes) => {
      const exists = prevNotes.find((n) => n._id === savedNote._id);
      return exists
        ? prevNotes.map((n) => (n._id === savedNote._id ? savedNote : n))
        : [...prevNotes, savedNote];
    });
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete note");
    }
  };

  return (
    <div className="p-3 sm:p-6 bg-gradient-to-tr from-indigo-50 via-white to-purple-50 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm mb-6">
        My Notes
      </h1>

      {/* Notes list */}
      {notes.length === 0 ? (
        <p className="text-gray-500 text-center italic">No notes found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {notes.map((note) => (
            <div
              key={note._id}
              className="p-5 bg-white shadow-md hover:shadow-xl rounded-2xl border border-gray-200 hover:border-indigo-300 hover:scale-[1.02] transition-transform"
            >
              <h2 className="text-lg sm:text-xl font-semibold text-indigo-700 truncate">
                {note.title}
              </h2>
              <p className="text-gray-600 mt-2 line-clamp-3">
                {note.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setSelectedNote(note);
                    setIsModelOpen(true);
                  }}
                  className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm rounded-lg shadow hover:scale-105 transition"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDelete(note._id)}
                  className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-rose-600 text-white text-sm rounded-lg shadow hover:scale-105 transition"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Floating Add Note Button (always visible) */}
      <button
        onClick={() => {
          setSelectedNote(null);
          setIsModelOpen(true);
        }}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-full shadow-xl hover:scale-110 transition transform text-base sm:text-lg"
      >
        ➕ Add Note
      </button>

      {/* Modal */}
      <NotesModel
        isModelOpen={isModelOpen}
        onClose={() => setIsModelOpen(false)}
        note={selectedNote}
        onSave={handleSave}
      />
    </div>
  );
};

export default Home;








