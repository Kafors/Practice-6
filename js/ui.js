export const setValid = (el) => {
    el.classList.add("valid");
    el.classList.remove("invalid");
};

export const setInvalid = (el) => {
    el.classList.add("invalid");
    el.classList.remove("valid");
};

export const showError = (el, msg) => {
    el.parentElement.querySelector(".error").textContent = msg;
};

export const clearError = (el) => {
    el.parentElement.querySelector(".error").textContent = "";
};

export const updateProgress = (form, bar) => {
    const inputs = form.querySelectorAll("input, textarea, select");
    const valid = [...inputs].filter(i => i.classList.contains("valid")).length;
    const percent = (valid / inputs.length) * 100;

    bar.style.width = percent + "%";
};