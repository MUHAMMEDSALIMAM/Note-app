
function NoteForm({ title, setTitle, content, setContent, addNote, editId }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow mb-5">
      <input
        className="w-full border p-2 rounded mb-3"
        placeholder="Title (optional)"
        maxLength={100}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-2 rounded mb-3"
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={addNote}
        className="bg-blue-600 text-white px-5 py-2 rounded"
      >
        {editId === null ? "Add Note" : "Update Note"}
      </button>
    </div>
  );
}

export default NoteForm;
