// this script add the value from data to input form
import { todoData } from "../manageData.js";

// const inputID = document.getElementById("inputID");
// const inputTitle = document.getElementById("inputTitle");
// const inputDetail = document.getElementById("inputDetail");
// const inputProject = document.getElementById("inputProject");
// const inputDueDate = document.getElementById("inputDueDate");
// const inputPriority = document.getElementById("inputPriority");

export function editToDo(dataID) {
    const data = todoData.getByID(dataID);
    const content = {
        Title: data["inputTitle"],
        Detail: data["inputDetail"],
        Project: data["inputProject"],
        DueDate: data["inputDueDate"],
        Priority: data["inputPriority"]
    }
    const inputID = document.getElementById("inputID");
    inputID.value = dataID;

    const inputTitle = document.getElementById("inputTitle");
    inputTitle.value = content.Title;

    const inputDetail = document.getElementById("inputDetail");
    inputDetail.value = content.Detail;

    const inputProject = document.getElementById("inputProject");
    inputProject.value = content.Project;

    const inputDueDate = document.getElementById("inputDueDate");
    inputDueDate.value = content.DueDate;

    const inputPriority = document.getElementById(`priority${content.Priority}`);
    inputPriority.checked = true;
}



export function editProject(project) {
    const inputID = document.getElementById("inputID");
    inputID.value = project;
    const inputTitle = document.getElementById("inputTitle");
    inputTitle.value = project;
}