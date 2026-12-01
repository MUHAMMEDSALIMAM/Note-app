
function NoteCard({ note, deleteNote, editNote, pinNote, archiveNote }) {
  return (
    <div className={`${note.color} p-4 rounded-xl shadow`}>
      <h3 className="font-bold text-lg">{note.title}</h3>
      <p className="my-3 whitespace-pre-wrap">{note.content}</p>

      <div className="flex gap-2 flex-wrap">
        <button onClick={editNote}>Edit</button>
        <button onClick={deleteNote}>Delete</button>
        <button onClick={pinNote}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>
        <button onClick={archiveNote}>
          {note.archived ? "Unarchive" : "Archive"}
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
