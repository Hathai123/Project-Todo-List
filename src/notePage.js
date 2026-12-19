import "./notePage.css";
import { createElement } from "./setContent.js";
import { noteData } from "./manageData.js";
import { pageState } from "./pageState.js";

export function notePage() {
    const content = document.getElementById("content");
    const noteList = document.createElement("div");
    noteList.id = "noteList";
    for (let data of noteData.getList()) {
        const note = createNote(data);
        noteList.appendChild(note);
    }
    content.appendChild(noteList);

}

// only add note when on note page
export function createOneNote(data) {
    if (pageState.getState() === "__Note") {
        const noteList = document.getElementById("noteList");
        const note = createNote(data);
        noteList.appendChild(note);
    }
}

// note title no character more than 40 detal no more than 400
// when unselect save edit note
function createNote(data) {
    const id = data["inputID"];
    const title = data["inputTitle"];
    const detail = data["inputDetail"];
    const note = createElement("div", "note");
    note.id = id;
    const closeBtn = createElement("button", "closeBtn");
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => {
        noteData.remove(id);
        note.parentNode.removeChild(note);
    })
    const noteTitle = createElement("div", "title");
    noteTitle.innerText = title;
    noteTitle.contentEditable = true;
    noteTitle.addEventListener("keydown", (e) => {
        check_charcount(e, 40);
    });
    noteTitle.addEventListener("focusout", () => {
        noteData.edit(id,noteTitle.textContent,noteDetail.textContent);
    });

    const noteDetail = createElement("div", "detail");
    noteDetail.innerText = detail;
    noteDetail.contentEditable = true;
    noteDetail.addEventListener("keydown", (e) => {
        check_charcount(e, 400);
    });
    noteDetail.addEventListener("focusout", () => {
        noteData.edit(id,noteTitle.textContent,noteDetail.textContent);
    });

    note.appendChild(closeBtn);
    note.appendChild(noteTitle);
    note.appendChild(noteDetail);
    return note;
}

function check_charcount(e, max) {
    if (e.keyCode !== 8 && e.target.textContent.length >= max) {
        e.preventDefault();
    }
}

