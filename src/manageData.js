// manageData.js

// example data
let todoList = [
    {
        "inputID": "aaa",
        "inputTitle": "aaa",
        "inputDetail": "",
        "inputProject": "",
        "inputDueDate": "2026-12-1",
        "inputPriority": "High",
        "isActive": false
    },
    {
        "inputID": "bbb",
        "inputTitle": "bbb",
        "inputDetail": "",
        "inputProject": "",
        "inputDueDate": "2026-12-5",
        "inputPriority": "Medium",
        "isActive": true
    },
    {
        "inputID": "ccc",
        "inputTitle": "ccc",
        "inputDetail": "",
        "inputProject": "p1",
        "inputDueDate": "2026-12-3",
        "inputPriority": "Low",
        "isActive": true
    }
];
let projectList = ["home","excercise","p1", "p2"];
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

function makeCopy(arr){
    return arr.map((x) => x);
}