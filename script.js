'use strict';

// ---------- Отримання елементів ----------
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const termsError = document.getElementById('termsError');

const togglePasswordBtn = document.getElementById('togglePassword');
const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');
const clearBtn = document.getElementById('clearBtn');
const successMessage = document.getElementById('successMessage');

// ---------- Допоміжні функції ----------
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(input, isValid) {
  input.classList.remove('is-valid', 'is-invalid');
  input.classList.add(isValid ? 'is-valid' : 'is-invalid');
}

function resetFieldState(input) {
  input.classList.remove('is-valid', 'is-invalid');
}

function showError(errorEl, message) {
  errorEl.textContent = message;
  errorEl.classList.add('is-visible');
}

function clearError(errorEl) {
  errorEl.textContent = '';
  errorEl.classList.remove('is-visible');
}

// ---------- Валідатори окремих полів ----------
function validateName() {
  const value = nameInput.value.trim();
  if (value.length === 0) {
    setFieldState(nameInput, false);
    showError(nameError, "Поле обов'язкове для заповнення");
    return false;
  }
  if (value.length < 2) {
    setFieldState(nameInput, false);
    showError(nameError, "Ім'я повинно містити щонайменше 2 символи");
    return false;
  }
  setFieldState(nameInput, true);
  clearError(nameError);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value.length === 0) {
    setFieldState(emailInput, false);
    showError(emailError, "Поле обов'язкове для заповнення");
    return false;
  }
  if (!emailRegex.test(value)) {
    setFieldState(emailInput, false);
    showError(emailError, "Введіть коректну адресу електронної пошти");
    return false;
  }
  setFieldState(emailInput, true);
  clearError(emailError);
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length === 0) {
    setFieldState(passwordInput, false);
    showError(passwordError, "Поле обов'язкове для заповнення");
    return false;
  }
  if (value.length < 6) {
    setFieldState(passwordInput, false);
    showError(passwordError, "Пароль повинен містити щонайменше 6 символів");
    return false;
  }
  setFieldState(passwordInput, true);
  clearError(passwordError);
  return true;
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (value.length === 0) {
    setFieldState(confirmPasswordInput, false);
    showError(confirmPasswordError, "Поле обов'язкове для заповнення");
    return false;
  }
  if (value !== passwordInput.value) {
    setFieldState(confirmPasswordInput, false);
    showError(confirmPasswordError, "Паролі не збігаються");
    return false;
  }
  setFieldState(confirmPasswordInput, true);
  clearError(confirmPasswordError);
  return true;
}

function validateTerms() {
  const checked = termsCheckbox.checked;
  const checkboxWrapper = termsCheckbox.closest('.form__checkbox');
  if (!checked) {
    checkboxWrapper.classList.add('is-invalid');
    showError(termsError, "Необхідно погодитись з умовами");
    return false;
  }
  checkboxWrapper.classList.remove('is-invalid');
  clearError(termsError);
  return true;
}

// ---------- Подія input (перевірка під час введення) ----------
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
  validatePassword();
  // Якщо підтвердження вже заповнене — перевірити збіг повторно
  if (confirmPasswordInput.value.length > 0) validateConfirmPassword();
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);
termsCheckbox.addEventListener('input', validateTerms);

// ---------- Подія blur (перевірка після втрати фокуса) ----------
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
passwordInput.addEventListener('blur', validatePassword);
confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

// ---------- Подія click — показати/приховати пароль ----------
function togglePasswordVisibility(input, button) {
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
  button.textContent = isPassword ? '🙈' : '👁';
  button.setAttribute(
    'aria-label',
    isPassword ? 'Приховати пароль' : 'Показати пароль'
  );
}

togglePasswordBtn.addEventListener('click', () =>
  togglePasswordVisibility(passwordInput, togglePasswordBtn)
);
toggleConfirmPasswordBtn.addEventListener('click', () =>
  togglePasswordVisibility(confirmPasswordInput, toggleConfirmPasswordBtn)
);

// ---------- Подія click — очищення форми ----------
clearBtn.addEventListener('click', () => {
  form.reset();

  // Скидання станів полів
  [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach(
    resetFieldState
  );

  // Скидання повідомлень про помилки
  [nameError, emailError, passwordError, confirmPasswordError, termsError].forEach(
    clearError
  );

  // Скидання чекбокса
  const checkboxWrapper = termsCheckbox.closest('.form__checkbox');
  checkboxWrapper.classList.remove('is-invalid');

  // Повернення пароля до типу password
  passwordInput.type = 'password';
  confirmPasswordInput.type = 'password';
  togglePasswordBtn.textContent = '👁';
  toggleConfirmPasswordBtn.textContent = '👁';

  // Приховування повідомлення про успіх
  successMessage.classList.remove('is-visible');
  successMessage.textContent = '';

  // Повернення фокуса на перше поле
  nameInput.focus();
});

// ---------- Подія submit — перевірка всіх полів ----------
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isPasswordValid &&
    isConfirmValid &&
    isTermsValid;

  if (!isFormValid) {
    successMessage.classList.remove('is-visible');
    successMessage.textContent = '';

    // Переміщення фокуса на перше невалідне поле
    const firstInvalid = form.querySelector('.is-invalid, .form__checkbox.is-invalid input');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // Успішна валідація
  successMessage.textContent = 'Форму успішно заповнено!';
  successMessage.classList.add('is-visible');
});