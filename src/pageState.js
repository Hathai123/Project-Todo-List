let state = "";
const getState = () => state;
const setState = (value) => { state = String(value) };

export { getState, setState };