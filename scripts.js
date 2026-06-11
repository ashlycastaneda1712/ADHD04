
function switchTab(btn, lang) {
  const container = btn.closest('.code-header').nextElementSibling;
  const tabs = btn.parentNode.querySelectorAll('.tab-btn');

  tabs.forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const tsContent = container.querySelector('.tab-content.ts');
  const jsContent = container.querySelector('.tab-content.js');

  if (lang === 'ts') {
    tsContent.classList.remove('d-none');
    jsContent.classList.add('d-none');
  } else {
    tsContent.classList.add('d-none');
    jsContent.classList.remove('d-none');
  }
}

function copyCode(btn) {
  const container = btn.closest('.code-header').nextElementSibling;
  const visibleCode = container.querySelector('.tab-content:not(.d-none) code, code');
  const textToCopy = visibleCode.innerText;

  navigator.clipboard.writeText(textToCopy);

  const icon = btn.querySelector('i');
  icon.className = 'bi bi-check-lg text-success';

  setTimeout(() => {
    icon.className = 'bi bi-clipboard';
  }, 1500);
}