const projectSearch = document.querySelector('#projectSearch');
const projectFilter = document.querySelector('#projectFilter');
const projectItems = document.querySelectorAll('.project-item');
const projectCount = document.querySelector('#projectCount');

function filterProjects() {
  const search = projectSearch.value.trim().toLowerCase();
  const category = projectFilter.value;
  let visibleCount = 0;

  projectItems.forEach(function (item) {
    const matchesText = item.textContent.toLowerCase().includes(search);
    const matchesCategory = category === 'all' || item.dataset.category === category;
    item.hidden = !(matchesText && matchesCategory);
    if (!item.hidden) {
      visibleCount++;
    }
  });

  projectCount.textContent = visibleCount + ' project ' + (visibleCount === 1 ? 'entry' : 'entries');
  document.querySelector('#noProjects').hidden = visibleCount !== 0;
}

projectSearch.addEventListener('input', filterProjects);
projectFilter.addEventListener('change', filterProjects);
document.querySelector('#resetProjects').addEventListener('click', function () {
  projectSearch.value = '';
  projectFilter.value = 'all';
  filterProjects();
  projectSearch.focus();
});
const contactForm = document.querySelector('#contactForm');
const senderName = document.querySelector('#senderName');
const senderEmail = document.querySelector('#senderEmail');
const senderMessage = document.querySelector('#senderMessage');
const messageTopic = document.querySelector('#messageTopic');
const messagePreview = document.querySelector('#messagePreview');
const formStatus = document.querySelector('#formStatus');
const fields = [senderName, senderEmail, senderMessage];

function validateField(field) {
  let valid = field.checkValidity() && field.value.trim().length > 0;
  if (field === senderMessage) valid = valid && field.value.trim().length >= 10;
  field.classList.toggle('is-invalid', !valid);
  field.setAttribute('aria-invalid', String(!valid));
  return valid;
}

function updateEmailPreview() {
  const subject = messageTopic.value + ' — ' + senderName.value.trim();
  const body = 'Hi Mukhammadkarim,\n\n' + senderMessage.value.trim()
    + '\n\nFrom: ' + senderName.value.trim() + '\nReply email: ' + senderEmail.value.trim();
  document.querySelector('#previewSubject').textContent = subject;
  document.querySelector('#previewBody').textContent = body;
  document.querySelector('#openEmail').href = 'mailto:umarovm123@gmail.com?subject='
    + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  let firstInvalid = null;
  fields.forEach(function (field) {
    if (!validateField(field) && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    messagePreview.hidden = true;
    formStatus.textContent = 'Please check the highlighted fields.';
    firstInvalid.focus();
    return;
  }
  updateEmailPreview();
  messagePreview.hidden = false;
  formStatus.textContent = 'Preview ready. Open your email app to review and send.';
  document.querySelector('#previewTitle').focus();
});

contactForm.addEventListener('input', function (event) {
  document.querySelector('#characterCount').textContent = senderMessage.value.length + ' / 1500';
  if (fields.includes(event.target) && event.target.hasAttribute('aria-invalid')) {
    validateField(event.target);
  }
  if (!messagePreview.hidden) {
    messagePreview.hidden = true;
    formStatus.textContent = 'Message changed. Preview it again before opening your email app.';
  }
});
const themeToggle = document.querySelector('#themeToggle');
function applyTheme(theme) {
  document.documentElement.dataset.bsTheme = theme;
  themeToggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}
try {
  applyTheme(localStorage.getItem('umarov-ca-theme') === 'dark' ? 'dark' : 'light');
} catch (error) {
  applyTheme('light');
}
themeToggle.addEventListener('click', function () {
  const theme = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('umarov-ca-theme', theme); } catch (error) {  }
});
document.querySelectorAll('#mainNav .nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const menu = document.querySelector('#mainNav');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

document.querySelector('#currentYear').textContent = new Date().getFullYear();
