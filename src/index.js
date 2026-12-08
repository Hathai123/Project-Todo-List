import "./styles.css";
import { createToDoList } from "./todoCard.js";
import pageState from "./pageState.js";
import { clearContent } from "./setContent.js";


// Home : show all todo
const onHome = changeStatePage("_Home");
const navHome = document.getElementById("navHome")
navHome.addEventListener("click", onHome);
onHome();

// Today : show todo that due today
const onToday = changeStatePage("_Today");
const navToday = document.getElementById("navToday")
navToday.addEventListener("click", onToday);

// Week : show todo that will due in 7 day
const onWeek = changeStatePage("_Week");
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
    li.appendChild(a);
    showProjectName.appendChild(li);
}


// Notes : show all notes


// make all nav when click change style to display active
import { loopAddActiveMechanic } from "./setActiveNav.js";
const mainNav = document.getElementById("mainNav");
loopAddActiveMechanic(mainNav, "nav a");

// make fuction to create function for change page
function changeStatePage(state) {
    return function returnedFunction() {
        if (state !== pageState.getState()) {
            const content = document.getElementById("content");
            pageState.setState(state);
            console.log(pageState.getState());
            clearContent(content);
            content.appendChild(createToDoList());
        }
    }
}