import "./App.css";
import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import SearchBar from "./components/SearchBar";

function App() {

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [color, setColor] = useState("bg-yellow-100");
  const [editId, setEditId] = useState(null);
  const [archive, setArchive] = useState(false);

  useEffect(function () {
    const savedNotes = localStorage.getItem("notes");

    if (savedNotes !== null) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  useEffect(function () {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote() {

    if (content.trim() === "") {
      alert("Enter note");
      return;
    }

    if (editId === null) {

      const newNote = {
        id: Date.now(),
        title: title,
        content: content,
        color: color,
        pinned: false,
        archived: false
      };

      setNotes(notes.concat(newNote));

    } else {

      const updatedNotes = [];

      for (let i = 0; i < notes.length; i++) {

        if (notes[i].id === editId) {
          const updatedNote = {
            ...notes[i],
            title: title,
            content: content,
            color: color
          };

          updatedNotes.push(updatedNote);
        } else {
          updatedNotes.push(notes[i]);
        }
      }

      setNotes(updatedNotes);
      setEditId(null);
    }

    setTitle("");
    setContent("");
  }

  function editNote(note) {
    setTitle(note.title);
    setContent(note.content);
    setColor(note.color);
    setEditId(note.id);
  }

  function deleteNote(id) {

    if (confirm("Delete this note?")) {

      const remainingNotes = [];

      for (let i = 0; i < notes.length; i++) {
        if (notes[i].id !== id) {
          remainingNotes.push(notes[i]);
        }
      }

      setNotes(remainingNotes);
    }
  }

  function pinNote(id) {
    const updatedNotes = [];

    for (let i = 0; i < notes.length; i++) {

      if (notes[i].id === id) {
        const updatedNote = {
          ...notes[i],
          pinned: !notes[i].pinned
        };

        updatedNotes.push(updatedNote);
      } else {
        updatedNotes.push(notes[i]);
      }
    }

    setNotes(updatedNotes);
  }

  function archiveNote(id) {
    const updatedNotes = [];

    for (let i = 0; i < notes.length; i++) {

      if (notes[i].id === id) {
        const updatedNote = {
          ...notes[i],
          archived: !notes[i].archived
        };

        updatedNotes.push(updatedNote);
      } else {
        updatedNotes.push(notes[i]);
      }
    }

    setNotes(updatedNotes);
  }

  const filteredNotes = [];

  for (let i = 0; i < notes.length; i++) {

    if (notes[i].archived === archive) {

      const noteTitle = notes[i].title.toLowerCase();
      const noteContent = notes[i].content.toLowerCase();
      const searchText = search.toLowerCase();

      if (noteTitle.includes(searchText) ||
          noteContent.includes(searchText)) {
        filteredNotes.push(notes[i]);
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5">

      <h1 className="text-3xl font-bold text-center">
        My Notes
      </h1>

      <NoteForm
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        addNote={addNote}
        editId={editId}
      />

      <div className="flex gap-3 my-4">

        <button onClick={function () { setColor("bg-yellow-100"); }}>
          Yellow
        </button>

        <button onClick={function () { setColor("bg-green-100"); }}>
          Green
        </button>

        <button onClick={function () { setColor("bg-blue-100"); }}>
          Blue
        </button>

        <button onClick={function () { setColor("bg-pink-100"); }}>
          Pink
        </button>

      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <button onClick={function () { setArchive(!archive); }}>
        {archive ? "Show Notes" : "Show Archive"}
      </button>

      <NoteList
        notes={filteredNotes}
        deleteNote={deleteNote}
        editNote={editNote}
        pinNote={pinNote}
        archiveNote={archiveNote}
      />

    </div>
  );
}

export default App;
