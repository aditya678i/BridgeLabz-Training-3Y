// Q9: Form Submit Blocker with preventDefault() and Live Errors
const signupForm = document.getElementById('signupForm');
const userName = document.getElementById('userName');
const userEmail = document.getElementById('userEmail');
const userPassword = document.getElementById('userPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

function validateName() {
  if (!userName.value.trim()) {
    nameError.textContent = 'Name is required.';
    return false;
  }
  nameError.textContent = '';
  return true;
}

function validateEmail() {
  const val = userEmail.value.trim();
  if (!val || !val.includes('@')) {
    emailError.textContent = 'Valid email containing @ is required.';
    return false;
  }
  emailError.textContent = '';
  return true;
}

function validatePassword() {
  if (userPassword.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    return false;
  }
  passwordError.textContent = '';
  return true;
}

// Clear errors automatically as user corrects input
userName.addEventListener('input', validateName);
userEmail.addEventListener('input', validateEmail);
userPassword.addEventListener('input', validatePassword);

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formSuccess.textContent = '';

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isNameValid && isEmailValid && isPasswordValid) {
    formSuccess.textContent = 'Form Submitted Successfully!';
  }
});
