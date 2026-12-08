const pageState = (function () {
    let state = "";
    const getState = () => state;
    const setState = (value) => { state = String(value) };
    return { getState, setState};
})();

export default pageState;