// manageData.js

// example data
let todoList = [
    {
        "inputID": "aaa",
        "inputTitle": "aaa",
        "inputDetail": "",
        "inputProject": "",
        "inputDueDate": new Date(),
        "inputPriority": "High",
        "isActive": false
    },
    {
        "inputID": "bbb",
        "inputTitle": "bbb",
        "inputDetail": "",
        "inputProject": "",
        "inputDueDate": new Date().setDate(new Date().getDate() + 6),
        "inputPriority": "Medium",
        "isActive": true
    },
    {
        "inputID": "ccc",
        "inputTitle": "ccc",
        "inputDetail": "",
        "inputProject": "p1",
        "inputDueDate": new Date().setDate(new Date().getDate() - 3),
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