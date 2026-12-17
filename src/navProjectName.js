import { projectPage } from "./projectPage.js";
import { changeStatePage } from "./pageState.js";
import { activeMechanic } from "./setActiveNav.js";

const showProjectName = document.getElementById("showProjectName");
export function projectOnNav(project){
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.id = project;
    a.textContent = project;
    const onProject = changeStatePage(project,projectPage);
    a.addEventListener("click",onProject);
    li.appendChild(a);
    showProjectName.appendChild(li);
    const mainNav = document.getElementById("mainNav");
    activeMechanic(mainNav, a);
}