function activeMechanic(parent,node) {
    node.addEventListener("click", () => {
        if (!node.className.includes("active")) {
            const current = parent.getElementsByClassName("active");
            current[0].className = current[0].className.replace(" active", "");
            node.className += " active";
        }
    })
}

function loopAddActiveMechanic(parent, selector) {
    const navList = parent.querySelectorAll(selector);
    for (let nav of navList) {
        activeMechanic(parent, nav);
    }
}

export { loopAddActiveMechanic };