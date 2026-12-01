
import NoteCard from "./NoteCard";

function NoteList({ notes, deleteNote, editNote, pinNote, archiveNote }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={() => deleteNote(note.id)}
          editNote={() => editNote(note)}
          pinNote={() => pinNote(note.id)}
          archiveNote={() => archiveNote(note.id)}
        />
      ))}
    </div>
  );
}

export default NoteList;
