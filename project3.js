const btnEl = document.getElementById("btn");
const appEl = document.getElementById("app");


getNotes().forEach(note => {
    const noteEl = createNoteEl(note.id, note.content);
    appEl.appendChild(noteEl);
});

function createNoteEl(id, content) {
    const element = document.createElement("textarea");
    element.classList.add("note");
    element.placeholder = "Empty Note";
    element.value = content;

    element.addEventListener("dblclick", () => {
        const warning = confirm("Do you want to delete this note?");
        if (warning) {
            deleteNote(id, element);
        }
    });

    element.addEventListener("input", () => {
        updateNote(id, element.value);
    });

    return element;
}

function deleteNote(id, element) {
    const notes = getNotes().filter(note => note.id !== id);
    saveNote(notes);
    appEl.removeChild(element);
}

function updateNote(id, content) {
    const notes = getNotes();
    const target = notes.find(note => note.id === id);
    target.content = content;
    saveNote(notes);
}

function addNote() {
    const notes = getNotes();

    const noteObj = {
        id: Date.now(),
        content: ""
    };

    const noteEl = createNoteEl(noteObj.id, noteObj.content);
    appEl.appendChild(noteEl);

    notes.push(noteObj);
    saveNote(notes);
}

function saveNote(notes) {
    localStorage.setItem("note-app", JSON.stringify(notes));
}

function getNotes() {
    return JSON.parse(localStorage.getItem("note-app") || "[]");
}

btnEl.addEventListener("click", addNote);
