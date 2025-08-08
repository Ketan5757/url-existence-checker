// Grab elements
const inputEl = document.getElementById('url-input');
const formatStatusEl = document.getElementById('format-status');
const existenceStatusEl = document.getElementById('existence-status');

// URL format check
function isValidUrl(str) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

// Mock "server" existence check
function mockCheckExistence(url) {
  return new Promise(resolve => {
    setTimeout(() => {
      const exists = Math.random() > 0.3;      
      const type = exists && Math.random() > 0.5 ? 'file' : 'folder';
      resolve({ exists, type });
    }, 300);
  });
}

// Throttle helper
function throttle(fn, delay) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
}

//  Wire up input event with throttled existence check
const throttledCheck = throttle(url => {
  existenceStatusEl.textContent = 'Checking…';
  mockCheckExistence(url).then(({ exists, type }) => {
    existenceStatusEl.textContent = exists
      ? `✅ Exists (${type})`
      : '❌ Does not exist';
  });
}, 500);

inputEl.addEventListener('input', () => {
  const url = inputEl.value.trim();
  if (isValidUrl(url)) {
    formatStatusEl.textContent = '✅ Format OK';
    throttledCheck(url);
  } else {
    formatStatusEl.textContent = '❌ Invalid URL';
    existenceStatusEl.textContent = '';
  }
});