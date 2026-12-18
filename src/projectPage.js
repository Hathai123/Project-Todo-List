import { getState } from "./pageState.js";
import { createToDoList } from "./todoCard.js";
import { createElement, createSVG } from "./setContent.js";
import { alertEditProject } from "./alert/callAlert.js";
import { deleteProject } from "./manageData.js";

export function projectPage() {
    const content = document.getElementById("content");
    const project = getState();
    // add project name as header
    const projectName = createElement("div", "projectName");
    const span = document.createElement("span");
    span.textContent = project;
    projectName.appendChild(span);
    // this edit button alert edit project's name
    const editBtn = document.createElement("button");
    const editIcon = createSVG("pencil", "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z");
    editBtn.appendChild(editIcon);
    editBtn.addEventListener("click", () => {
        alertEditProject(project);
    })
    projectName.appendChild(editBtn);
    content.appendChild(projectName);
    // add todo card
    createToDoList();
    // if no activity show empty content
    const todoList = document.getElementById("todoList");
    if(!todoList.firstChild) {
        content.appendChild(emptyContent(project));
    }
}

function emptyContent(project){
    const emptyProject = document.createElement("div");
    emptyProject.id = "emptyProject";
    const h3 = document.createElement("h3");
    h3.textContent = "Empty Project!";
    const p = document.createElement("p");
    p.textContent = "Create a new to-do item or delete project.";
    const button = document.createElement("button");
    button.textContent = "Delete Project";
    button.addEventListener("click",()=>{
        deleteProject(project);
        document.getElementById("navHome").click();
        const projectLink = document.getElementById(project).parentNode;
        projectLink.parentNode.removeChild(projectLink);
        
    })
    emptyProject.append(h3,p,button);
    return emptyProject;
}