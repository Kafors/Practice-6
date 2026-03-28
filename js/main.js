import { validators } from "./validation.js";
import { debounce } from "./utils.js";
import { setValid, setInvalid, showError, clearError, updateProgress } from "./ui.js";

const form = document.getElementById("contactForm");
const progressBar = document.getElementById("progress-bar");
const submitBtn = document.getElementById("submitBtn");
const successMsg = document.getElementById("successMessage");

const inputs = form.querySelectorAll("input, textarea, select");

// LIVE VALIDATION
const validateField = (input) => {
    const id = input.id;
    const value = input.value.trim();

    if (validators[id](value)) {
        setValid(input);
        clearError(input);
    } else {
        setInvalid(input);
        showError(input, "Некоректне значення");
    }

    updateProgress(form, progressBar);
    checkForm();
};

const debouncedValidate = debounce(validateField, 300);

inputs.forEach(input => {
    input.addEventListener("input", () => {
        debouncedValidate(input);

        // counter
        if (input.id === "message") {
            const counter = input.parentElement.querySelector(".counter");
            counter.textContent = `${input.value.length} / 500`;
        }
    });
});

// CHECK FORM
const checkForm = () => {
    const allValid = [...inputs].every(i => i.classList.contains("valid"));
    submitBtn.disabled = !allValid;
};

// SUBMIT
form.addEventListener("submit", (e) => {
    e.preventDefault();

    submitBtn.textContent = "Відправка...";
    submitBtn.disabled = true;

    setTimeout(() => {
        successMsg.classList.remove("hidden");
        form.reset();
        progressBar.style.width = "0%";
    }, 1000);
});