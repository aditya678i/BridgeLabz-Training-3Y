// Q3: Multi-Step Form with Next/Back & Validation
let currentStep = 1;
const totalSteps = 3;

const steps = document.querySelectorAll('.step');
const backBtn = document.getElementById('backBtn');
const nextBtn = document.getElementById('nextBtn');
const form = document.getElementById('multiStepForm');
const summaryBox = document.getElementById('summaryBox');

function showStep(stepNumber) {
  steps.forEach((stepEl) => {
    stepEl.classList.toggle('active', Number(stepEl.dataset.step) === stepNumber);
  });
  backBtn.style.display = stepNumber > 1 ? 'inline-block' : 'none';
  nextBtn.textContent = stepNumber === totalSteps ? 'Finish' : 'Next';
}

function validateCurrentStep() {
  if (currentStep === 1) {
    const name = document.getElementById('stepName').value.trim();
    const err = document.getElementById('errStep1');
    if (!name) {
      err.textContent = 'Name is required.';
      return false;
    }
    err.textContent = '';
    return true;
  }
  if (currentStep === 2) {
    const email = document.getElementById('stepEmail').value.trim();
    const err = document.getElementById('errStep2');
    if (!email || !email.includes('@')) {
      err.textContent = 'Please enter a valid email containing @.';
      return false;
    }
    err.textContent = '';
    return true;
  }
  if (currentStep === 3) {
    const password = document.getElementById('stepPassword').value;
    const err = document.getElementById('errStep3');
    if (password.length < 6) {
      err.textContent = 'Password must be at least 6 characters.';
      return false;
    }
    err.textContent = '';
    return true;
  }
  return false;
}

nextBtn.addEventListener('click', () => {
  if (!validateCurrentStep()) return;

  if (currentStep < totalSteps) {
    currentStep++;
    showStep(currentStep);
  } else {
    form.style.display = 'none';
    summaryBox.style.display = 'block';
    summaryBox.innerHTML = `
      <h3>Registration Summary</h3>
      <p><strong>Name:</strong> ${document.getElementById('stepName').value.trim()}</p>
      <p><strong>Email:</strong> ${document.getElementById('stepEmail').value.trim()}</p>
      <p><strong>Password:</strong> ••••••</p>
    `;
  }
});

backBtn.addEventListener('click', () => {
  if (currentStep > 1) {
    currentStep--;
    showStep(currentStep);
  }
});
