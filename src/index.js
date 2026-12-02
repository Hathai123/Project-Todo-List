import "./styles.css";
import { createToDoList } from "./todoCard.js";

const content = document.getElementById("content");
onHome();
// Home : show all todo
function onHome() {
    content.appendChild(createToDoList());
}
// Today : show todo that due today

// Week : show todo that will due in 7 day

// Projects : under it show all project's name
// when click project's name show all todo in that project
import { getProjectList } from "./manageData.js";
const showProjectName = document.getElementById("showProjectName");
for (let project of getProjectList()) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = project;
    li.appendChild(a);
    showProjectName.appendChild(li);
}


// Notes : show all notes


// make all nav when click change style to display active
import { loopAddActiveMechanic } from "./setActiveNav.js";
const mainNav = document.getElementById("mainNav");
loopAddActiveMechanic(mainNav, "nav a");