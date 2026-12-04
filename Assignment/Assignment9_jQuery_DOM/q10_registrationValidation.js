// Q10: Registration Form Validation using jQuery
$(document).ready(function () {
  const existingEmails = ['test@example.com', 'admin@site.com', 'aditya@gmail.com'];

  $('#regForm').submit(function (event) {
    event.preventDefault();
    let isValid = true;
    const errors = [];

    const $name = $('#regName');
    const $email = $('#regEmail');
    const $password = $('#regPassword');

    // Reset borders
    $('input').css('border', '1px solid #cbd5e1');

    // 1. Check Name not empty
    if (!$name.val().trim()) {
      $name.css('border', '2px solid red');
      errors.push('Name is required.');
      isValid = false;
    }

    // 2. Check Email format & uniqueness
    const emailVal = $email.val().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      $email.css('border', '2px solid red');
      errors.push('Valid email is required.');
      isValid = false;
    } else if (existingEmails.includes(emailVal.toLowerCase())) {
      $email.css('border', '2px solid red');
      errors.push('Email is already registered.');
      isValid = false;
    }

    // 3. Check Password >= 8 chars
    if ($password.val().length < 8) {
      $password.css('border', '2px solid red');
      errors.push('Password must be at least 8 characters.');
      isValid = false;
    }

    // 4 & 5. Show success or error message
    if (isValid) {
      existingEmails.push(emailVal.toLowerCase());
      $('#regStatus').css('color', 'green').text('Registration Successful!');
    } else {
      $('#regStatus').css('color', 'red').text(errors.join(' '));
    }
  });
});
