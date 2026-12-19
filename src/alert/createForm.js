// this script make input form for alert
import "./formInput.css";
import { clearContent } from "../setContent.js";
import { todoData, projectData, noteData } from "../manageData.js";
import { createOneToDo, createToDoCard } from '../todoCard.js';
import { projectOnNav } from "../navProjectName.js";
import { createOneNote } from "../notePage.js";
import { pageState } from "../pageState.js";

// form
function inputID() {
    const inputID = createInput("inputID", "inputID", "hidden");
    return inputID;
};

function inputTitle(placeholder) {
    const inputTitle = createInput("inputTitle", "inputTitle", "text");
    inputTitle.required = true;
    inputTitle.minLength = 1;
    inputTitle.maxLength = 40;
    inputTitle.placeholder = placeholder;
    return inputTitle;
};

function inputDetail(placeholder) {
    const inputDetail = document.createElement("textarea");
    inputDetail.id = "inputDetail";
    inputDetail.name = "inputDetail";
    inputDetail.maxLength = 400;
    inputDetail.placeholder = placeholder;
    return inputDetail;
};

function inputDueDate() {
    const dueDateSection = document.createElement("div");
    const labelDueDate = createLabel("inputDueDate", "Due Date : ");
    const inputDueDate = createInput("inputDueDate", "inputDueDate", "date");
    inputDueDate.required = true;
    dueDateSection.appendChild(labelDueDate);
    dueDateSection.appendChild(inputDueDate);
    return dueDateSection;
};

function inputProject() {
    const projectSection = document.createElement("div");
    const inputProject = document.createElement("select");
    inputProject.id = "inputProject";
    inputProject.name = "inputProject";
    const labelProject = createLabel("inputProject", "Project : ");
    projectSection.appendChild(labelProject);
    projectSection.appendChild(inputProject);
    inputProject.options[0] = new Option("---None---", "");
    const projectList = projectData.getList();
    for (let val of projectList) {
        inputProject.options[inputProject.options.length] = new Option(val, val);
        if (pageState.getState() === val) {
            inputProject.options[inputProject.options.length - 1].selected = true;
        }
    }
    return projectSection;
};

function inputPriority() {
    const prioritySection = document.createElement("div");
    const priorityHead = document.createElement("span");
    priorityHead.textContent = "Priority : ";
    prioritySection.appendChild(priorityHead);
    const priorityChoices = ["High", "Medium", "Low"];
    for (let i = 0; i < priorityChoices.length; i++) {
        const choice = priorityChoices[i];
        const theID = "priority" + choice;
        const input = createInput(theID, "inputPriority", "radio");
        input.value = choice;
        if (i === 0)
            input.defaultChecked = true;
        const label = createLabel(theID, choice);
        prioritySection.appendChild(input);
        prioritySection.appendChild(label);
    }
    return prioritySection;
};

function submitBtn() {
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.id = "submitBtn";
    submitBtn.textContent = "submit";
    return submitBtn;
};


function createInput(id, name, type) {
    const input = document.createElement("input");
    input.id = id;
    input.name = name;
    input.type = type;
    return input;
};

function createLabel(id, content) {
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = content;
    return label;
};

function closeAlert() {
    const forAlert = document.getElementById("forAlert");
    clearContent(forAlert);
}

// form input todo
export function formTodo(id) {
    const form = document.createElement("form");
    form.name = "formToDo";
    form.appendChild(inputID());
    form.appendChild(inputTitle("Title : e.g Pay bills"));
    form.appendChild(inputDetail("Details : e.g internet, phone, rent"));
    form.appendChild(inputProject());
    form.appendChild(inputDueDate());
    form.appendChild(inputPriority());
    form.appendChild(submitBtn());
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        submitForm(form);
    })
    return form;
};

// form input project
export function formProject() {
    const form = document.createElement("form");
    form.name = "formProject";
    const theID = inputID();
    form.appendChild(theID);
    const theTitle = inputTitle("Title : e.g Work, Home");
    form.appendChild(theTitle);
    form.appendChild(submitBtn());
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (validateProjectForm(theID.value, theTitle.value)) {
            submitForm(form);
        }
    })
    return form;
};

// form input note
export function formNote() {
    const form = document.createElement("form");
    form.name = "formNote";
    form.appendChild(inputID());
    form.appendChild(inputTitle("Title : e.g Must Buy"));
    form.appendChild(inputDetail("Details : e.g 2 Milks, 1 Egg"));
    form.appendChild(submitBtn());
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        submitForm(form);
    })
    return form;
};

// when submit data if inputId have value mean edit if not mean add new data
// when addData display new data on page
function submitForm(form) {
    const formData = new FormData(form);
    const dataObj = Object.fromEntries(formData);
    if (dataObj.inputID) {
        switch (form.name) {
            case "formToDo":
                todoData.edit(dataObj);
                // create new todo card then replace the old one
                const newToDo = createToDoCard(todoData.getByID(dataObj.inputID));
                const oldToDo = document.getElementById(dataObj.inputID);
                oldToDo.parentNode.replaceChild(newToDo, oldToDo);
                break;
            case "formProject":
                projectData.edit(dataObj);
                // change project's name on nav
                const projectLink = document.getElementById("showProjectName").querySelector("#" + dataObj.inputID);
                projectLink.id = dataObj.inputTitle;
                projectLink.textContent = dataObj.inputTitle;
                // change project's name on project's page
                const projectName = document.querySelector(".projectName>span");
                projectName.textContent = dataObj.inputTitle;
                // change pageState's name to match present
                pageState.setState(dataObj.inputTitle);
                break;
        }
    }
    else {
        switch (form.name) {
            case "formToDo":
                todoData.add(dataObj);
                createOneToDo(dataObj);
                break;
            case "formProject":
                const project = dataObj.inputTitle;
                projectData.add(project);
                projectOnNav(project);
                document.getElementById(project).click();
                break;
            case "formNote":
                noteData.add(dataObj);
                createOneNote(dataObj);
                break;
        }
    }
    form.reset();
    closeAlert();
}

//  validate project form no text startwith "__" and no same word in projectList
function validateProjectForm(oldName, newName) {
    const projectList = projectData.getList();
    console.log(projectList);
    if (newName.startsWith("__")) {
        alert("Can't start project's name with __");
        return false;
    } else if (projectList.includes(newName) && oldName !== newName) {
        alert("Already have " + newName);
        return false;
    } else
        return true;
}