import * as theForm from "./createForm.js";
import { clearContent } from "../setContent.js";
import { loopAddActiveMechanic } from "../setActiveNav.js";

// nav
export default function navForm(content) {
    const navList = [
        { id: "navToDo", content: "To Do", display: theForm.formTodo() },
        { id: "navProject", content: "Project", display: theForm.formProject() },
        { id: "navNote", content: "Note", display: theForm.formNote() }
    ];
    const nav = document.createElement("nav");
    const ul = document.createElement("ul");
    for (let i = 0; i < navList.length; i++) {
        const link = navList[i];
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.id = link.id;
        a.textContent = link.content;
        a.className = "navTitle";
        if (i === 0) {
            a.className += " active";
            content.appendChild(link.display);
        }
        a.addEventListener("click", () => {
            clearContent(content);
            content.appendChild(link.display);
        })
        li.appendChild(a);
        ul.appendChild(li);
    }


    nav.appendChild(ul);
    loopAddActiveMechanic(nav, "nav a");
    return nav;
}

