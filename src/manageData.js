// manageData.js
// example data
import { addDays, format } from 'date-fns';
const today = new Date();
function formatDate(date) {
    return format(new Date(date), 'yyyy-MM-dd');
}
let todoList = [
    {
        "inputID": crypto.randomUUID(),
        "inputTitle": "summary project",
        "inputDetail": "",
        "inputProject": "Work",
        "inputDueDate": formatDate(today),
        "inputPriority": "High",
        "isActive": false
    },
    {
        "inputID": crypto.randomUUID(),
        "inputTitle": "Buy Eggs",
        "inputDetail": "1 pack",
        "inputProject": "",
        "inputDueDate": formatDate(addDays(today, 1)),
        "inputPriority": "Medium",
        "isActive": true
    },
    {
        "inputID": crypto.randomUUID(),
        "inputTitle": "Jogging",
        "inputDetail": "",
        "inputProject": "Exercise",
        "inputDueDate": formatDate(addDays(today, -3)),
        "inputPriority": "Low",
        "isActive": true
    }
];
let projectList = ["Work", "Exercise"];
let noteList = [
    {
        "inputID": crypto.randomUUID(),
        "inputTitle": "Shopping List",
        "inputDetail": "-milk\n-butter\n-meat"
    },
    {
        "inputID": crypto.randomUUID(),
        "inputTitle": "Lunch",
        "inputDetail": "pasta 2"
    }
];

// when no localStorage add exampleData to localStorage
if (storageAvailable("localStorage")) {
    if (localStorage.getItem("todoList")) {
        todoList = JSON.parse(localStorage.getItem("todoList"));
    }
    else {
        localStorage.setItem("todoList", JSON.stringify(todoList));
    }
    if (localStorage.getItem("projectList")) {
        projectList = JSON.parse(localStorage.getItem("projectList"));
    }
    else {
        localStorage.setItem("projectList", JSON.stringify(projectList));
    }
    if (localStorage.getItem("noteList")) {
        noteList = JSON.parse(localStorage.getItem("noteList"));
    }
    else {
        localStorage.setItem("noteList", JSON.stringify(noteList));
    }
} else {
    // Too bad, no localStorage for us
    alert("No LocalStorage, Feature not Working");
}

// todoData contain function use to interact with all todoList
export const todoData = (function () {
    function getList() {
        const arr = makeCopy(todoList);
        return arr.sort(compareDuedate);
    };
    function getByID(id) {
        const index = findIndexOfObject(todoList, id);
        return todoList[index];
    };
    function add(dataObj) {
        dataObj.inputID = crypto.randomUUID();
        dataObj.isActive = true;
        todoList.push(dataObj);
        updateLocalStorage();
    };
    function remove(id) {
        const index = findIndexOfObject(todoList, id);
        todoList.splice(index, 1);
        updateLocalStorage();
    };
    function edit(dataObj) {
        const index = findIndexOfObject(todoList, dataObj.inputID);
        const activeStatus = todoList[index].isActive;
        todoList[index] = dataObj;
        todoList[index].isActive = activeStatus;
        updateLocalStorage();
    };
    const updateLocalStorage = function(){
        localStorage.setItem("todoList", JSON.stringify(todoList));
    }
    return { getList, getByID, add, remove, edit };
})();

// projectData contain function use to interact with all projectList
export const projectData = (function () {
    function getList() {
        return makeCopy(projectList);
    };
    function add(project) {
        projectList.push(project);
        updateLocalStorage();
    };
    function remove(project) {
        const index = projectList.indexOf(project);
        projectList.splice(index, 1);
        updateLocalStorage();
    };
    function edit(dataObj) {
        const oldName = dataObj.inputID;
        const newName = dataObj.inputTitle;
        const index = projectList.indexOf(oldName);
        projectList[index] = newName;
        updateLocalStorage();
    };
    const updateLocalStorage = function(){
        localStorage.setItem("projectList", JSON.stringify(projectList));
    }
    return { getList, add, remove, edit };
})();

// noteData contain function use to interact with all noteList
export const noteData = (function () {
    function getList() {
        return makeCopy(noteList);
    };
    function add(dataObj) {
        dataObj.inputID = crypto.randomUUID();
        noteList.push(dataObj);
        updateLocalStorage();
    };
    function remove(id) {
        const index = findIndexOfObject(noteList, id);
        noteList.splice(index, 1);
        updateLocalStorage();
    }
    function edit(id,newTitle,newDetail) {
        const index = findIndexOfObject(noteList, id);
        noteList[index].inputTitle = newTitle;
        noteList[index].inputDetail = newDetail;
        updateLocalStorage();
    };
    const updateLocalStorage = function(){
        localStorage.setItem("noteList", JSON.stringify(noteList));
    }
    return { getList, add, remove, edit };
})();


// send the copy array so the data stay private
function makeCopy(arr) {
    return arr.map((x) => x);
}
// data send by todoList sort by dueDate
function compareDuedate(a, b) {
    if (a.inputDueDate < b.inputDueDate) {
        return -1;
    }
    if (a.inputDueDate > b.inputDueDate) {
        return 1;
    }
    return 0;
}


function findIndexOfObject(arr, id) {
    return arr.findIndex((obj) => obj["inputID"] === id);
}

// function that detects whether localStorage is both supported and available:
function storageAvailable(type) {
    let storage;
    try {
        storage = window[type];
        const x = "__storage_test__";
        storage.setItem(x, x);
        storage.removeItem(x);
        return true;
    } catch (e) {
        return (
            e instanceof DOMException &&
            e.name === "QuotaExceededError" &&
            // acknowledge QuotaExceededError only if there's something already stored
            storage &&
            storage.length !== 0
        );
    }
}