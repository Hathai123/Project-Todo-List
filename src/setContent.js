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

export function createSVG(title, path) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    const svgTitle = document.createElement("title");
    svgTitle.textContent = title;
    const svgPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svgPath.setAttribute("d", path);
    svg.appendChild(svgTitle);
    svg.appendChild(svgPath);
    return svg;
}