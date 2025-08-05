function addNote() {
  const input = document.getElementById("noteInput");
  const text = input.value.trim();
  if (text === "") return;

  const notes = JSON.parse(localStorage.getItem("notes") || "[]");
  notes.push(text);
  localStorage.setItem("notes", JSON.stringify(notes));
  input.value = "";
  displayNotes();
}

function deleteNote(index) {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}

function editNote(index) {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");

  const container = document.getElementById("notesContainer");
  const noteDiv = container.children[index];

  const oldNote = notes[index];

  noteDiv.innerHTML = `
    <textarea id="editInput">${oldNote}</textarea>
    <button onclick="saveNote(${index})">💾 Save</button>
    <button onclick="displayNotes()">❌ Cancel</button>
  `;
}

function saveNote(index) {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");
  const newText = document.getElementById("editInput").value.trim();
  if (newText === "") return;

  notes[index] = newText;
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}

function displayNotes() {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");
  const container = document.getElementById("notesContainer");
  container.innerHTML = "";

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      ${note}
      <button class="delete-btn" onclick="deleteNote(${index})">🗑</button>
      <button class="delete-btn" style="right: 60px; background: orange;" onclick="editNote(${index})">✏️ Edit</button>
    `;
    container.appendChild(div);
  });
}

window.onload = displayNotes;

