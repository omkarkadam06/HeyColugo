// Bridge between the website and the HeyColugo Android app.
// Everything here does nothing on the normal website.

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const isApp = () =>
  typeof window !== 'undefined' && !!window.__HEYCOLUGO_APP__;

const whenAppReady = () =>
  new Promise((resolve) => {
    const ready = () =>
      window.flutter_inappwebview &&
      typeof window.flutter_inappwebview.callHandler === 'function';
    if (ready()) return resolve(true);
    const done = () => resolve(ready());
    window.addEventListener('flutterInAppWebViewPlatformReady', done, { once: true });
    setTimeout(done, 5000);
  });

const callApp = async (name, ...args) => {
  if (!isApp()) return null;
  if (!(await whenAppReady())) return null;
  try {
    return await window.flutter_inappwebview.callHandler(name, ...args);
  } catch (e) {
    console.warn(`App bridge "${name}" failed:`, e);
    return null;
  }
};

// ---------- Google (native sign-in) ----------
export const googleSignInNative = () => callApp('googleSignIn');

// ---------- Push notifications ----------
const getUser = () => {
  try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
};

const postPushToken = async (token) => {
  const jwt = localStorage.getItem('token');
  if (!jwt || !token) return;
  const user = getUser();
  const uid = user?._id || user?.id || user?.email || '';
  const marker = `${uid}:${token}`;
  localStorage.setItem('hc_push_token', token);
  if (localStorage.getItem('hc_push_registered') === marker) return; // already sent

  try {
    const res = await fetch(`${API_BASE_URL}/api/notifications/register-device`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwt}` },
      body: JSON.stringify({ token, platform: 'android' }),
    });
    if (res.ok) localStorage.setItem('hc_push_registered', marker);
  } catch (e) {
    console.warn('Push registration failed:', e);
  }
};

export async function registerPushDevice() {
  if (!isApp() || !localStorage.getItem('token')) return;
  const r = await callApp('enablePush'); // asks permission (Android 13+) if needed
  if (r && r.ok && r.token) await postPushToken(r.token);
}

// ---------- Today's test status (drives reminders + alert icon) ----------
export const reportTestStatus = (pending) =>
  callApp('setTestStatus', { pending: !!pending });

let lastReported = null; // the Dashboard polls often; only talk to the app when the value changes
export const reportTestStatusIfChanged = (pending) => {
  if (!isApp()) return;
  const value = !!pending;
  if (lastReported === value) return;
  lastReported = value;
  return reportTestStatus(value);
};

let listenerAdded = false;
export function initAppBridge() {
  if (!isApp()) return;
  if (!listenerAdded) {
    listenerAdded = true;
    // the app fires this when Firebase rotates the push token
    window.addEventListener('heycolugo:push-token', (e) => postPushToken(e.detail?.token));
  }
  registerPushDevice();
}

// Call this at the START of every logout (before the token is removed)
export async function appLogout() {
  const jwt = localStorage.getItem('token');
  const pushToken = localStorage.getItem('hc_push_token');
  localStorage.removeItem('hc_push_registered');
  localStorage.removeItem('hc_push_token');
  lastReported = null;
  if (!isApp()) return;

  if (jwt && pushToken) {
    try {
      await fetch(`${API_BASE_URL}/api/notifications/unregister-device`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwt}` },
        body: JSON.stringify({ token: pushToken }),
      });
    } catch (e) { /* ignore */ }
  }
  await reportTestStatus(false);
}

// ---------- Saving files ----------
export function saveBlobFile(blob, filename) {
  if (isApp()) {
    const reader = new FileReader();
    reader.onloadend = () => callApp('blobDownload', reader.result, blob.type || '', filename);
    reader.readAsDataURL(blob);
    return;
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}