// manageData.js
import { addDays } from 'date-fns';
const today = new Date();

// example data
let todoList = [
    {
        "inputID": "aaa",
        "inputTitle": "aaa",
        "inputDetail": "",
        "inputProject": "",
        "inputDueDate": today,
        "inputPriority": "High",
        "isActive": false
    },
    {
        "inputID": "bbb",
        "inputTitle": "bbb",
        "inputDetail": "",
        "inputProject": "",
        "inputDueDate": addDays(today, 6),
        "inputPriority": "Medium",
        "isActive": true
    },
    {
        "inputID": "ccc",
        "inputTitle": "ccc",
        "inputDetail": "asdfjklje",
        "inputProject": "p1",
        "inputDueDate": addDays(today, -3),
        "inputPriority": "Low",
        "isActive": true
    }
];
let projectList = ["home", "excercise", "p1", "p2"];
let noteList = [
    {
        "inputID": "n1",
        "inputTitle": "n1",
        "inputDetail": "asdf"
    },
    {
        "inputID": "n2",
        "inputTitle": "n2",
        "inputDetail": "qwer"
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

function makeCopy(arr) {
    return arr.map((x) => x);
}

export function getToDoByID(id){
    return findObjectByID(todoList, id);
}

function findObjectByID(arr, id) {
    const index = arr.findIndex((obj) => obj["inputID"] === id);
    return arr[index];
}