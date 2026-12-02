import "./styles.css";
import {createToDoList} from "./todoCard.js";

const content = document.getElementById("content");
onHome();
// Home : show all todo
function onHome(){
    content.appendChild(createToDoList());
}
// Today : show todo that due today

// Week : show todo that will due in 7 day

// Projects : under it show all project's name
// when click project's name show all todo in that project

// Notes : show all notes