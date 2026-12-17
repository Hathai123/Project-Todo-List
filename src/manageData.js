// manageData.js
import { addDays, format } from 'date-fns';
const today = new Date();
function formatDate(date) {
    return format(new Date(date), 'yyyy-MM-dd');
}

// example data
let todoList = [
    {
        "inputID": "___example1",
        "inputTitle": "summary project",
        "inputDetail": "",
        "inputProject": "work",
        "inputDueDate": formatDate(today),
        "inputPriority": "High",
        "isActive": false
    },
    {
        "inputID": "___example2",
        "inputTitle": "Buy Eggs",
        "inputDetail": "1 pack",
        "inputProject": "",
        "inputDueDate": formatDate(addDays(today, 1)),
        "inputPriority": "Medium",
        "isActive": true
    },
    {
        "inputID": "___example3",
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
        "inputID": "___n1",
        "inputTitle": "Shopping List",
        "inputDetail": "-milk\n-butter\n-meat"
    },
    {
        "inputID": "___n2",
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
    const index = findIndexOfObject(arr, id);
    return arr[index];
}

function findIndexOfObject(arr, id) {
    return arr.findIndex((obj) => obj["inputID"] === id);
}

//  add new data to toDoList + create 1 todo card
export function addToDo(dataObj) {
    dataObj.inputID = crypto.randomUUID();
    dataObj.isActive = true;
    todoList.push(dataObj);
}
//  add new data to projectList
export function addProject(dataObj) {
    projectList.push(dataObj.inputTitle);
    console.log(projectList);
}
//  add new data to noteList
export function addNote(dataObj) {
    dataObj.inputID = crypto.randomUUID();
    noteList.push(dataObj);
}

export function deleteToDo(id) {
    const index = findIndexOfObject(todoList, id);
    todoList.splice(index, 1);
}

export function deleteProject(project) {
    const index = projectList.indexOf(project);
    projectList.splice(index, 1);
    console.log(projectList);
}

export function deleteNote(id) {
    const index = findIndexOfObject(noteList, id);
    noteList.splice(index, 1);
}
