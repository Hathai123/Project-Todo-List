import "./notePage.css";
import { createElement } from "./setContent.js";
import { getNoteList } from "./manageData.js";

export function notePage() {
    const content = document.getElementById("content");
    const noteList = document.createElement("div");
    noteList.id = "noteList";
    for (let data of getNoteList()) {
        const note = createNote(data);
        noteList.appendChild(note);
    }
    content.appendChild(noteList);

}

// only add note when on note page
import { getState } from "./pageState.js";
export function createOneNote(data) {
    if (getState() === "__Note") {
        const noteList = document.getElementById("noteList");
        const note = createNote(data);
        noteList.appendChild(note);
    }
}


function createNote(data) {
    const id = data["inputID"];
    const title = data["inputTitle"];
    const detail = data["inputDetail"];
    const note = createElement("div", "note");
    note.id = id;
    const closeBtn = createElement("button", "closeBtn");
    closeBtn.textContent = "×";
    const noteTitle = createElement("div", "title");
    noteTitle.innerText = title;
    noteTitle.contentEditable = true;
    const noteDetail = createElement("div", "detail");
    noteDetail.innerText = detail;
    noteDetail.contentEditable = true;
    note.appendChild(closeBtn);
    note.appendChild(noteTitle);
    note.appendChild(noteDetail);
    return note;
}