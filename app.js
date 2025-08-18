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

// Throttle but also run the last call after delay
function throttle(fn, delay) {
  let timeoutId;
  let lastArgs;

  return function (...args) {
    lastArgs = args;

    if (!timeoutId) {
      fn(...lastArgs);
      timeoutId = setTimeout(() => {
        if (lastArgs) {
          fn(...lastArgs);
          lastArgs = null;
        }
        timeoutId = null;
      }, delay);
    }
  };
}

// To avoid showing old results when input changed
let latestCheckId = 0;

const throttledCheck = throttle(url => {
  const checkId = ++latestCheckId;
  existenceStatusEl.textContent = 'Checking...';

  mockCheckExistence(url).then(({ exists, type }) => {
    if (checkId !== latestCheckId) return; // ignore outdated response

    existenceStatusEl.textContent = exists
      ? `✅ Exists (${type})`
      : '❌ Does not exist';
  });
}, 500);

inputEl.addEventListener('input', () => {
  const url = inputEl.value.trim();

  // bump id so old requests don't update anymore
  latestCheckId++;

  if (isValidUrl(url)) {
    formatStatusEl.textContent = '✅ Format OK';
    throttledCheck(url);
  } else {
    formatStatusEl.textContent = '❌ Invalid URL';
    existenceStatusEl.textContent = '';
  }
});
