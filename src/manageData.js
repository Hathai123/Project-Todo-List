// manageData.js
import { addDays,format } from 'date-fns';
const today = new Date();
function formatDate(date) {
    return format(new Date(date), 'yyyy-MM-dd');
}

// example data
let todoList = [
    {
        "inputID": "example1",
        "inputTitle": "summary project",
        "inputDetail": "",
        "inputProject": "work",
        "inputDueDate": formatDate(today),
        "inputPriority": "High",
        "isActive": false
    },
    {
        "inputID": "example2",
        "inputTitle": "Buy Eggs",
        "inputDetail": "1 pack",
        "inputProject": "",
        "inputDueDate": formatDate(addDays(today, 1)),
        "inputPriority": "Medium",
        "isActive": true
    },
    {
        "inputID": "example3",
        "inputTitle": "Jogging",
        "inputDetail": "",
        "inputProject": "excercise",
        "inputDueDate": formatDate(addDays(today, -3)),
        "inputPriority": "Low",
        "isActive": true
    }
];
let projectList = ["work", "excercise"];
let noteList = [
    {
        "inputID": "n1",
        "inputTitle": "Shopping List",
        "inputDetail": "-milk\n-butter\n-meat"
    },
    {
        "inputID": "n2",
        "inputTitle": "Lunch",
        "inputDetail": "pasta 2"
    }
];

// sent all todo in sort by duedate
export function getToDoList() {
    const arr = makeCopy(todoList);
    return arr.sort(compareDuedate);
}
function compareDuedate(a, b) {
    if (a.inputDueDate < b.inputDueDate) {
        return -1;
    }
    if (a.inputDueDate > b.inputDueDate) {
        return 1;
    }
    return 0;
}

// sent all project name
export function getProjectList() {
    return makeCopy(projectList);
}

export function getNoteList() {
    return makeCopy(noteList);
}

function makeCopy(arr) {
    return arr.map((x) => x);
}

export function getToDoByID(id) {
    return findObjectByID(todoList, id);
}

function findObjectByID(arr, id) {
    const index = arr.findIndex((obj) => obj["inputID"] === id);
    return arr[index];
}

// check form and add to their respective form
export function addData(form) {
    switch (form.name) {
        case "formToDo": addToDo(form); break;
        case "formProject": addProject(form); break;
        case "formNote": addNote(form); break;
    }
}
//  add new data to toDoList + create 1 todo card
import { createOneToDo } from './todoCard.js';
function addToDo(form) {
    const formData = new FormData(form);
    const dataObj = Object.fromEntries(formData);
    dataObj.inputID = crypto.randomUUID();
    dataObj.isActive = true;
    todoList.push(dataObj);
    createOneToDo(dataObj);
}
//  add new data to projectList
function addProject(form) {
    const formData = new FormData(form);
    const dataObj = Object.fromEntries(formData);
    projectList.push(dataObj.inputTitle);
    console.log(projectList);
}
//  add new data to noteList
function addNote(form) {
    const formData = new FormData(form);
    const dataObj = Object.fromEntries(formData);
    dataObj.inputID = crypto.randomUUID();
    noteList.push(dataObj);
    console.log(noteList);
}

// check form and add to their respective form
export function editData(form) {
    switch (form.name) {
        case "formToDo": editToDo(form); break;
        case "formProject": editProject(form); break;
        case "formNote": editNote(form); break;
    }
}