import "./callAlert.css"
import { clearContent, createElement } from "../setContent.js";


const forAlert = document.getElementById("forAlert");
// add button => alert input for create + nav to switch input for 1.create todo 2.create project 3. create note
import navForm from "./navInput.js";
export function alertAdd() {
    const alertBox = createElement("div", "alertBox");
    const alertContent = createElement("div", "alertContent");
    alertContent.appendChild(createHeader(`Add...`, alertBox));
    const inputContent = document.createElement("div");
    inputContent.className = "inputContent";
    alertContent.appendChild(navForm(inputContent));
    alertContent.appendChild(inputContent);
    alertBox.appendChild(alertContent);
    forAlert.appendChild(alertBox);
    
}

// edit button => alert input for create todo with all the data on form
import { formTodo } from "./createForm.js";
import { editToDo } from "./editForm.js";
export function alertEdit(title, dataID) {
    const alertBox = createElement("div", "alertBox");
    const alertContent = createElement("div", "alertContent");
    alertContent.appendChild(createHeader(`Edit ${title}`, alertBox));
    const inputContent = document.createElement("div");
    inputContent.className = "inputContent";
    inputContent.appendChild(formTodo());
    alertContent.appendChild(inputContent);
    alertBox.appendChild(alertContent);
    forAlert.appendChild(alertBox);
    editToDo(dataID);
}

// detail button => alert detail in todo card
import showDetail from "./showDetail.js";
export function alertDetail(title, dataID) {
    const alertBox = createElement("div", "alertBox");
    const alertContent = createElement("div", "alertContent");
    alertContent.appendChild(createHeader(`${title}'s details`, alertBox));
    const detailContent = showDetail(dataID);
    alertContent.appendChild(detailContent);
    alertBox.appendChild(alertContent);
    forAlert.appendChild(alertBox);
}

// edit button under project name alert project form
import { formProject } from "./createForm.js";
import { editProject } from "./editForm.js";
export function alertEditProject(project) {
    const alertBox = createElement("div", "alertBox");
    const alertContent = createElement("div", "alertContent");
    alertContent.appendChild(createHeader(`Change ${project}'s name`, alertBox));
    const inputContent = document.createElement("div");
    inputContent.className = "inputContent";
    inputContent.appendChild(formProject());
    alertContent.appendChild(inputContent);
    alertBox.appendChild(alertContent);
    forAlert.appendChild(alertBox);
    editProject(project);
}

function createHeader(textcontent, close) {
    const header = document.createElement("header");
    const headText = document.createElement("div");
    headText.textContent = textcontent;
    const closeBtn = document.createElement("button");
    closeBtn.className = "closeBtn";
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => {
        clearContent(close.parentNode);
    });
    header.appendChild(headText);
    header.appendChild(closeBtn);
    return header;
}