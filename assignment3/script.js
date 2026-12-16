const form = document.getElementById('feedbackForm');

  const nameInput = document.getElementById('studentName');
  const emailInput = document.getElementById('studentEmail');
  const courseInput = document.getElementById('course');
  const feedbackInput = document.getElementById('feedbackText');

  const nameField = document.getElementById('nameField');
  const emailField = document.getElementById('emailField');
  const courseField = document.getElementById('courseField');
  const feedbackField = document.getElementById('feedbackField');

  const successFlash = document.getElementById('successFlash');
  const storedDataArea = document.getElementById('storedDataArea');
  const sessionBanner = document.getElementById('sessionBanner');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Clear error automatically once field becomes valid
  function attachLiveValidation(input, fieldEl, validateFn) {
    input.addEventListener('input', () => {
      if (validateFn()) {
        fieldEl.classList.remove('error');
      }
    });
  }

  function validateName() {
    const valid = nameInput.value.trim().length > 0;
    nameField.classList.toggle('error', !valid);
    return valid;
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const valid = val.length > 0 && emailRegex.test(val);
    emailField.classList.toggle('error', !valid);
    if (val.length === 0) {
      document.getElementById('emailError').textContent = 'Email is required.';
    } else if (!emailRegex.test(val)) {
      document.getElementById('emailError').textContent = 'Please enter a valid email address.';
    }
    return valid;
  }

  function validateCourse() {
    const valid = courseInput.value.trim().length > 0;
    courseField.classList.toggle('error', !valid);
    return valid;
  }

  function validateFeedback() {
    const valid = feedbackInput.value.trim().length > 0;
    feedbackField.classList.toggle('error', !valid);
    return valid;
  }

  attachLiveValidation(nameInput, nameField, validateName);
  attachLiveValidation(emailInput, emailField, validateEmail);
  attachLiveValidation(feedbackInput, feedbackField, validateFeedback);
  courseInput.addEventListener('change', () => {
    if (validateCourse()) courseField.classList.remove('error');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameOk = validateName();
    const emailOk = validateEmail();
    const courseOk = validateCourse();
    const feedbackOk = validateFeedback();

    if (!(nameOk && emailOk && courseOk && feedbackOk)) {
      successFlash.classList.remove('show');
      return;
    }

    const data = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      course: courseInput.value,
      feedback: feedbackInput.value.trim()
    };

    // Local Storage - full details
    localStorage.setItem('studentFeedback', JSON.stringify(data));

    // Session Storage - only student name
    sessionStorage.setItem('currentSessionUser', data.name);

    successFlash.classList.add('show');
    form.reset();

    renderStoredData();
    renderSessionBanner();
  });

  document.getElementById('deleteBtn').addEventListener('click', function () {
    localStorage.removeItem('studentFeedback');
    sessionStorage.removeItem('currentSessionUser');
    successFlash.classList.remove('show');
    renderStoredData();
    renderSessionBanner();
  });

  function renderStoredData() {
    const raw = localStorage.getItem('studentFeedback');
    if (!raw) {
      storedDataArea.innerHTML = '<p class="empty-msg">No feedback stored.</p>';
      return;
    }
    const data = JSON.parse(raw);
    storedDataArea.innerHTML = `
      <div class="stored-row"><div class="label">Name</div><div class="value">${escapeHtml(data.name)}</div></div>
      <div class="stored-row"><div class="label">Email</div><div class="value">${escapeHtml(data.email)}</div></div>
      <div class="stored-row"><div class="label">Course</div><div class="value">${escapeHtml(data.course)}</div></div>
      <div class="stored-row"><div class="label">Feedback</div><div class="value">${escapeHtml(data.feedback)}</div></div>
    `;
  }

  function renderSessionBanner() {
    const user = sessionStorage.getItem('currentSessionUser');
    if (user) {
      sessionBanner.innerHTML = `<div class="session-banner">Current Session User: <strong>${escapeHtml(user)}</strong></div>`;
    } else {
      sessionBanner.innerHTML = '';
    }
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Initial render on page load
  renderStoredData();
  renderSessionBanner();