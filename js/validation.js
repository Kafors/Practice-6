export const validators = {
    name: value => /^[A-Za-zА-Яа-яІіЇїЄє]{2,}$/.test(value),

    email: value =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),

    phone: value =>
        /^\+380\d{9}$/.test(value),

    topic: value => value !== "",

    message: value =>
        value.length >= 20 && value.length <= 500
};