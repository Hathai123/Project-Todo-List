import "./todoCard.css";
import { getToDoList } from "./manageData.js";

import { format, isPast } from 'date-fns';

export function createToDoList() {
    const todoList = document.createElement("div");
    todoList.id = "todoList";
    for (let data of getToDoList()) {
        if (checkCon(data)) {
            const todoCard = createToDoCard(data);
            todoList.appendChild(todoCard);
        }
    }
    return todoList;
}

// return condition for data toshow in todo card base on page state we're in
import { getState } from "./pageState.js";
import { isToday, isWithinInterval, subDays, addDays, endOfDay } from 'date-fns';
function checkCon(data) {
    const project = data["inputProject"];
    const dueDate = data["inputDueDate"];
    switch (getState()) {
        case "__Home": return true;
        case "__Today": return isToday(dueDate);
        case "__Week":
            return isWithinInterval(dueDate, {
                start: subDays(new Date(), 1),
                end: addDays(new Date(), 6)
            });
        default: return (project === getState());
    }
}

// create todo card
function createToDoCard(data) {
    // set variable for show from data
    const id = data["inputID"];
    const title = data["inputTitle"];
    // const detail = data["inputDetail"];
    // const project = data["inputProject"];
    const dueDate = data["inputDueDate"];
    const priority = data["inputPriority"];
    const active = data["isActive"];

    // create card
    const todoCard = createElement("div", "todoCard");
    todoCard.id = id;
    // if alreadt pass dueDate make text color red
    if (isPast(endOfDay(dueDate))) {
        todoCard.className += " isPast";
    }
    const leftSide = createElement("div", "left");
    // showPriority
    const showPriority = createElement("div", priority);
    leftSide.appendChild(showPriority);
    // show active
    const checkContainer = createElement("label", "checkContainer");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    const cardTitle = createElement("div", "cardTitle");
    cardTitle.textContent = title;
    const checkmark = createElement("div", "checkmark");
    checkContainer.appendChild(checkbox);
    checkContainer.appendChild(cardTitle);
    checkContainer.appendChild(checkmark);
    if (!active) {
        checkbox.checked = true;
    }
    leftSide.appendChild(checkContainer);

    const rightSide = createElement("div", "right");
    // show Detail by alert
    const detailBtn = createElement("button", "detailBtn");
    detailBtn.textContent = "Details";
    detailBtn.addEventListener("click", () => {
        alert("detail click");
    })
    // show dueDate
    const showDueDate = createElement("div", "showDate");
    showDueDate.textContent = formatDate(dueDate);
    // ehit button when click alert edit todo form
    const editBtn = createElement("button", "editBtn");
    const editIcon = createSVG("square-edit-outline", "M5,3C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19H5V5H12V3H5M17.78,4C17.61,4 17.43,4.07 17.3,4.2L16.08,5.41L18.58,7.91L19.8,6.7C20.06,6.44 20.06,6 19.8,5.75L18.25,4.2C18.12,4.07 17.95,4 17.78,4M15.37,6.12L8,13.5V16H10.5L17.87,8.62L15.37,6.12Z");
    editBtn.appendChild(editIcon);
    editBtn.addEventListener("click", () => {
        alert("edit click");
    })

    // delete button when click remove card and remove data
    const delBtn = createElement("button", "delBtn");
    const delIcon = createSVG("trash-can-outline", "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z");
    delBtn.appendChild(delIcon);
    delBtn.addEventListener("click", () => {
        alert("edit click");
    })

    rightSide.appendChild(detailBtn);
    rightSide.appendChild(showDueDate);
    rightSide.appendChild(editBtn);
    rightSide.appendChild(delBtn);


    todoCard.appendChild(leftSide);
    todoCard.appendChild(rightSide);

    return todoCard;

}

// create element by element type and class name
function createElement(element, className) {
    const node = document.createElement(element);
    node.className = className;
    return node;
}

// create element by element type and class name
function createSVG(title, path) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    const svgTitle = document.createElement("title");
    svgTitle.textContent = title;
    const svgPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svgPath.setAttribute("d", path);
    svg.appendChild(svgTitle);
    svg.appendChild(svgPath);
    return svg;
}

// format date in '01 DEC 2026'
function formatDate(date) {
    return format(new Date(date), 'dd MMM yyyy');
}