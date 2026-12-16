import "./styles.css";
import { createToDoList } from "./todoCard.js";
import { getState, setState } from "./pageState.js";
import { clearContent } from "./setContent.js";
import { projectPage } from "./projectPage.js";


// Home : show all todo
const onHome = changeStatePage("__Home",createToDoList);
const navHome = document.getElementById("navHome")
navHome.addEventListener("click", onHome);
onHome();

// Today : show todo that due today
const onToday = changeStatePage("__Today",createToDoList);
const navToday = document.getElementById("navToday")
navToday.addEventListener("click", onToday);

// Week : show todo that will due in 7 day
const onWeek = changeStatePage("__Week",createToDoList);
const navWeek = document.getElementById("navWeek")
navWeek.addEventListener("click", onWeek);

// Projects : under it show all project's name
// when click project's name show all todo in that project
import { getProjectList } from "./manageData.js";
const showProjectName = document.getElementById("showProjectName");
for (let project of getProjectList()) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = project;
    const onProject = changeStatePage(project,projectPage);
    a.addEventListener("click",onProject);
    li.appendChild(a);
    showProjectName.appendChild(li);
}


// Notes : show all notes
import { notePage } from "./notePage.js";
const onNotes = changeStatePage("__Note",notePage);
const navNotes = document.getElementById("navNotes")
navNotes.addEventListener("click", onNotes);

// Add button : when click alert input form
import { alertAdd } from "./alert/callAlert.js";
const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click",alertAdd);

// make all nav when click change style to display active
import { loopAddActiveMechanic } from "./setActiveNav.js";
const mainNav = document.getElementById("mainNav");
loopAddActiveMechanic(mainNav, "nav a");

// make fuction to create function for change page
function changeStatePage(state,pageContent) {
    return function returnedFunction() {
        if (state !== getState()) {
            const content = document.getElementById("content");
            setState(state);
            clearContent(content);
            pageContent();
        }
    }
}