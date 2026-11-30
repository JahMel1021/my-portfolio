(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = ['name', 'email', 'subject', 'message'];
  const feedback = document.getElementById('form-feedback');
  const success = document.getElementById('success-message');

  function getError(field) {
    const input = document.getElementById(field);
    if (!input.value.trim()) return 'Please enter your ' + field + '.';
    if (field === 'email' && !input.validity.valid) return 'Please enter a valid email address.';
    return '';
  }

  function showFieldError(field, message) {
    const input = document.getElementById(field);
    const error = document.getElementById(field + '-error');
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message;
    error.hidden = !message;
  }

  fields.forEach(function (field) {
    const input = document.getElementById(field);
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') {
        showFieldError(field, getError(field));
      }
      feedback.hidden = true;
      success.hidden = true;
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    let firstInvalid = null;
    let errorCount = 0;

    fields.forEach(function (field) {
      const message = getError(field);
      showFieldError(field, message);
      if (message) {
        errorCount += 1;
        if (!firstInvalid) firstInvalid = document.getElementById(field);
      }
    });

    if (errorCount > 0) {
      feedback.textContent = 'There ' + (errorCount === 1 ? 'is ' : 'are ') +
        errorCount + ' field' + (errorCount === 1 ? '' : 's') +
        ' to correct. Review the error messages below.';
      feedback.hidden = false;
      success.hidden = true;
      feedback.focus();
      firstInvalid.focus();
      return;
    }

    feedback.hidden = true;
    success.hidden = false;
    success.focus();
  });
 const goalsButton = document.querySelector('#toggle-goals');
const goalsSection = document.querySelector('#goals-section');

if (goalsButton && goalsSection) {
    goalsButton.addEventListener('click', function () {
        const isHidden = goalsSection.hidden;

        goalsSection.hidden = !isHidden;
        goalsButton.textContent = isHidden ? 'Hide My Goals' : 'Show My Goals';
        goalsButton.setAttribute('aria-expanded', String(isHidden));
    });
} 
}());
