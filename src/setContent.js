export function clearContent(parent) {
    while (parent.lastElementChild) {
        parent.removeChild(parent.lastElementChild);
    }
}

export function createElement(element, className) {
    const node = document.createElement(element);
    node.className = className;
    return node;
}