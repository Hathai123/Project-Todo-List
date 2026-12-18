import { createElement } from "../setContent.js";
import { todoData } from "../manageData.js";
import { format } from 'date-fns';

export default function detailContent(dataID) {
    // create object with data use in detail alert
    const data = todoData.getByID(dataID);
    const content = {
        Title: data["inputTitle"],
        Detail: data["inputDetail"],
        Project: data["inputProject"],
        DueDate: formatDate(data["inputDueDate"]),
        Priority: data["inputPriority"]
    }

    // create detail
    const detailContent = createElement("div","detailContent");
    for(let [subject, value] of Object.entries(content)){
        const p = document.createElement("p");
        const theSubject = createElement("span","subject");
        theSubject.textContent = subject + " :"
        p.appendChild(theSubject);
        const theData = document.createElement("span");
        theData.textContent = value;
        p.appendChild(theData);
        detailContent.appendChild(p);
    }
    return detailContent;

}

function formatDate(date) {
    return format(new Date(date), 'dd MMM yyyy');
}