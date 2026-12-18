import { clearContent } from "./setContent.js";

let state = "";
const getState = () => state;
const setState = (value) => { state = String(value) };

export const pageState = { getState, setState };

export function changeStatePage(state,pageContent) {
    return function returnedFunction() {
        if (state !== getState()) {
            const content = document.getElementById("content");
            setState(state);
            clearContent(content);
            pageContent();
        }
    }
}