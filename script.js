let body = document.querySelector('body');
let inputs = document.querySelectorAll('input');

inputs.forEach(input => {
    input.addEventListener('click', () => {
        body.style.backgroundColor = input.value;
    });
});

let input = document.querySelector('#name-input');
let output = document.querySelector('#name-output');

input.addEventListener('input', () => {
    output.textContent = input.value;

    if (input.value.length === 0) {
        output.textContent = 'незнайомець';
    }
});

let validationInput = document.querySelector('#validation-input');

validationInput.addEventListener('blur', () => {
    if (validationInput.value.length !== Number(validationInput.dataset.length)) {

        if (validationInput.classList.contains('valid')) {
            validationInput.classList.remove('valid')
        }

        validationInput.classList.add('invalid');
    }
    if (validationInput.value.length === Number(validationInput.dataset.length)) {

        if (validationInput.classList.contains('invalid')) {
            validationInput.classList.remove('invalid')
        }

        validationInput.classList.add('valid')
    }
});

