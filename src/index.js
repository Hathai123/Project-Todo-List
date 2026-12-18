import "./styles.css";
import { createToDoList } from "./todoCard.js";
import { changeStatePage } from "./pageState.js";
import { notePage } from "./notePage.js";
import { alertAdd } from "./alert/callAlert.js";
import { loopAddActiveMechanic } from "./setActiveNav.js";
import { projectData } from "./manageData.js";
import { projectOnNav } from "./navProjectName.js";

// Home : show all todo
const onHome = changeStatePage("__Home",createToDoList);
const navHome = document.getElementById("navHome");
navHome.addEventListener("click", onHome);
onHome();

// Today : show todo that due today
const onToday = changeStatePage("__Today",createToDoList);
const navToday = document.getElementById("navToday");
navToday.addEventListener("click", onToday);

// Week : show todo that will due in 7 day
const onWeek = changeStatePage("__Week",createToDoList);
const navWeek = document.getElementById("navWeek");
navWeek.addEventListener("click", onWeek);


// Notes : show all notes
const onNotes = changeStatePage("__Note",notePage);
const navNotes = document.getElementById("navNotes");
navNotes.addEventListener("click", onNotes);

// Add button : when click alert input form
const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click",alertAdd);

// make all nav when click change style to display active
const mainNav = document.getElementById("mainNav");
loopAddActiveMechanic(mainNav, "nav a");

// Projects : under it show all project's name
// when click project's name show all todo in that project
for (let project of projectData.getList()) {
    projectOnNav(project);
}
