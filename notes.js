const fs = require("fs");

function addNote(note) {
    fs.appendFileSync("notes.txt", note + "\n");
}

function viewNotes() {
    if (!fs.existsSync("notes.txt")) {
        console.log("No notes found.");
        return;
    }

    const notes = fs.readFileSync("notes.txt", "utf-8");
    console.log(notes);
}


function deleteNotes() {
    fs.writeFileSync("notes.txt", "");
    console.log("All notes deleted!");
}


addNote("Learn Node.js");
addNote("Practice JavaScript");
viewNotes();

// deleteNotes();