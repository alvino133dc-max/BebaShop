/* ============================================================
   Halaman Masuk & Daftar — Firebase Authentication
   ============================================================ */
const cfg = window.FIREBASE_CONFIG || {};
const REQUIRED = ["apiKey", "authDomain", "projectId", "appId"];
const configured = REQUIRED.every(k => typeof cfg[k] === "string" && cfg[k].trim() && !/^PASTE/i.test(cfg[k]));
let mode = "login";

const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let auth = null;
let sdk = null;
let user = null;
let submitting = false;
let redirecting = false;
let readyPromise = null;

const alertBox = qs("#auth-alert");
const formsWrap = qs("#auth-forms");
const signedPanel = qs("#signed-panel");
const googleBtn = qs("#google-btn");

/* ---------- UI helpers ---------- */
function toast(message) {
    const t = qs("#ts");
    if (!t) return;
    t.textContent = message;
    t.classList.add("on");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.classList.remove("on"), 2200);
}

function showAlert(html, type) {
    if (!alertBox) return;
    alertBox.className = "auth-alert " + (type === "ok" ? "is-ok" : "is-error");
    alertBox.innerHTML = html;
    alertBox.hidden = false;
}

function hideAlert() {
    if (!alertBox) return;
    alertBox.hidden = true;
    alertBox.innerHTML = "";
}

function setupHintHTML() {
    const pid = encodeURIComponent(cfg.projectId || "");
    const url = `https://console.firebase.google.com/project/${pid}/authentication/providers`;
    return `<details class="setup-hint"><summary>Panduan mengaktifkan login</summary><ol>
<li>Buka <a href="${url}" target="_blank" rel="noopener">Firebase Console → Authentication</a>.</li>
<li>Klik <b>Get started</b> jika baru pertama kali membuka menu tersebut.</li>
<li>Di <b>Sign-in method</b>, aktifkan <b>Google</b> dan <b>Email/Password</b>.</li>
<li>Di <b>Settings → Authorized domains</b>, pastikan <code>localhost</code> dan domain hostingmu terdaftar.</li>
</ol></details>`;
}

function setAlertError(message, withSetup) {
    showAlert(esc(message) + (withSetup ? setupHintHTML() : ""), "error");
}

function initials(name) {
    const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
    return ((parts[0] || "?")[0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function setLoading(btn, on, busyText) {
    if (!btn) return;
    if (on) {
        if (!btn.dataset.label) btn.dataset.label = btn.textContent.trim();
        btn.textContent = busyText || "Memproses…";
        btn.disabled = true;
        btn.setAttribute("aria-busy", "true");
    } else {
        if (btn.dataset.label) btn.textContent = btn.dataset.label;
        btn.disabled = false;
        btn.removeAttribute("aria-busy");
    }
}

function fieldError(input, errEl, msg) {
    if (input) {
        input.classList.toggle("bad", !!msg);
        input.setAttribute("aria-invalid", msg ? "true" : "false");
    }
    if (errEl) errEl.textContent = msg || "";
    return !msg;
}

function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

/* ---------- Firebase init ---------- */
async function initFirebase() {
    if (!configured) {
        setAlertError("Login belum aktif: konfigurasi Firebase belum diisi di firebase-config.js.", false);
        return false;
    }
    try {
        const [appMod, authMod] = await Promise.all([
            import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
            import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js")
        ]);
        const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
        auth = authMod.getAuth(app);
        sdk = authMod;
        authMod.onAuthStateChanged(auth, applyUser);
        handleRedirectResult();   // tanpa await, supaya form tidak tertahan
        return true;
    } catch (err) {
        console.error("Firebase init gagal:", err);
        setAlertError("Gagal memuat Firebase. Periksa koneksi internet lalu muat ulang halaman.", false);
        return false;
    }
}

async function handleRedirectResult() {
    const intent = sessionStorage.getItem("bs_auth_intent");
    if (!intent) return;
    try {
        const result = await sdk.getRedirectResult(auth);
        sessionStorage.removeItem("bs_auth_intent");
        if (result && result.user) {
            finishAuth(result.user, intent === "register" ? "register" : "login", false);
        } else if (auth.currentUser) {
            goHome();
        }
    } catch (err) {
        sessionStorage.removeItem("bs_auth_intent");
        showAuthError(err);
    }
}

function goHome() {
    redirecting = false;
    if (window.setAppView) window.setAppView("shop");
}

async function ensureAuth() {
    const ok = await readyPromise;
    if (!ok || !auth || !sdk) {
        if (configured) setAlertError("Firebase belum siap. Muat ulang halaman lalu coba lagi.", false);
        return false;
    }
    return true;
}

/* ---------- Auth state ---------- */
function applyUser(u) {
    user = u;
    if (redirecting || submitting) return;

    if (u) {
        if (sessionStorage.getItem("bs_auth_intent")) return;
        goHome();
    } else {
        if (signedPanel) signedPanel.hidden = true;
        if (formsWrap) formsWrap.hidden = false;
        if (window.setAppView) window.setAppView("auth");
    }
}

function renderSignedPanel(u) {
    const name = u.displayName || "Pengguna BebasShop";
    const avatar = qs("#signed-avatar");
    if (avatar) {
        const photo = typeof u.photoURL === "string" && /^https:\/\//i.test(u.photoURL) ? u.photoURL : "";
        if (photo) {
            avatar.innerHTML = `<img src="${esc(photo)}" alt="" referrerpolicy="no-referrer" id="signed-photo">`;
            const img = qs("#signed-photo");
            if (img) img.addEventListener("error", () => { avatar.textContent = initials(name); }, { once: true });
        } else {
            avatar.textContent = initials(name);
        }
    }
    const nameEl = qs("#signed-name");
    const emailEl = qs("#signed-email");
    if (nameEl) nameEl.textContent = name;
    if (emailEl) emailEl.textContent = u.email || "Email tidak tersedia";
}

/* ---------- Error messages ---------- */
function showAuthError(err) {
    const code = (err && err.code) || "";
    console.error("Firebase Auth:", err);

    const setupCodes = ["auth/configuration-not-found", "auth/operation-not-allowed", "auth/admin-restricted-operation", "auth/unauthorized-domain", "auth/invalid-api-key"];
    const map = {
        "auth/configuration-not-found": "Firebase Authentication belum diaktifkan untuk project ini.",
        "auth/operation-not-allowed": "Metode login ini belum diaktifkan di Firebase Console.",
        "auth/unauthorized-domain": "Domain website ini belum diizinkan untuk login.",
        "auth/invalid-api-key": "Konfigurasi Firebase tidak valid. Periksa firebase-config.js.",
        "auth/invalid-email": "Format email belum benar.",
        "auth/user-disabled": "Akun ini dinonaktifkan. Hubungi admin BebasShop.",
        "auth/user-not-found": "Email atau password salah.",
        "auth/wrong-password": "Email atau password salah.",
        "auth/invalid-credential": "Email atau password salah.",
        "auth/invalid-login-credentials": "Email atau password salah.",
        "auth/email-already-in-use": "Email ini sudah terdaftar. Silakan masuk dengan akun tersebut.",
        "auth/weak-password": "Password terlalu lemah. Gunakan minimal 8 karakter.",
        "auth/too-many-requests": "Terlalu banyak percobaan. Tunggu beberapa saat lalu coba lagi.",
        "auth/network-request-failed": "Koneksi internet bermasalah. Periksa jaringan lalu coba lagi.",
        "auth/popup-closed-by-user": "Login Google dibatalkan.",
        "auth/cancelled-popup-request": "Login Google dibatalkan.",
        "auth/popup-blocked": "Popup Google diblokir browser. Izinkan popup lalu coba lagi.",
        "auth/account-exists-with-different-credential": "Email ini sudah terdaftar dengan metode login lain. Masuk menggunakan email dan password.",
        "auth/admin-restricted-operation": "Pendaftaran akun baru sedang dinonaktifkan di Firebase Console (Authentication → Settings → User actions).",
        "auth/password-does-not-meet-requirements": "Password belum memenuhi aturan keamanan. Gunakan huruf besar, huruf kecil, angka, dan simbol.",
        "auth/missing-password": "Password wajib diisi.",
        "auth/internal-error": "Terjadi gangguan di server Firebase. Coba lagi sebentar lagi.",
        "auth/web-storage-unsupported": "Browser memblokir penyimpanan (cookie/storage). Aktifkan lalu coba lagi."
    };

    const refererBlocked = /^auth\/requests-from-referer/.test(code);
    const msg = refererBlocked
        ? "API key Firebase membatasi domain. Di Google Cloud Console → Credentials, izinkan domain/localhost ini pada API key."
        : (map[code] || "Terjadi kesalahan" + (code ? " (" + code + ")" : "") + ". Coba lagi sebentar lagi.");
    const withSetup = setupCodes.includes(code);
    const extra = code === "auth/email-already-in-use" ? ` Silakan pilih tab Masuk.` : "";
    showAlert(esc(msg) + extra + (withSetup ? setupHintHTML() : ""), "error");
}

function friendlyNonAuthError(err) {
    console.error(err);
    setAlertError("Terjadi kesalahan saat memproses permintaan. Coba lagi.", false);
}

/* ---------- Redirect after login ---------- */
function finishAuth(u, kind, verifySent) {
    redirecting = false;
    submitting = false;
    if (u && u.displayName) sessionStorage.setItem("bs_hello", u.displayName);
    if (window.setAppView) window.setAppView("shop");
    toast(kind === "register"
      ? "Akun berhasil dibuat!" + (verifySent ? " Cek email untuk verifikasi." : "")
      : "Selamat datang kembali!");
}

/* ---------- Google ---------- */
async function googleAuth() {
    if (submitting || redirecting) return;
    if (!(await ensureAuth())) return;
    hideAlert();
    submitting = true;
    if (googleBtn) googleBtn.disabled = true;
    const provider = new sdk.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
        await sdk.signInWithPopup(auth, provider);
        submitting = false;
        finishAuth(auth.currentUser, mode, false);
    } catch (err) {
        const fallback = ["auth/popup-blocked", "auth/operation-not-supported-in-this-environment"];
        if (fallback.includes(err.code)) {
            try {
                sessionStorage.setItem("bs_auth_intent", mode);
                await sdk.signInWithRedirect(auth, provider);
                return;
            } catch (e2) {
                err = e2;
            }
        }
        submitting = false;
        if (googleBtn) googleBtn.disabled = false;
        showAuthError(err);
    }
}

/* ---------- Login email ---------- */
async function emailLogin(e) {
    e.preventDefault();
    if (submitting) return;
    hideAlert();
    const email = qs("#login-email"), pass = qs("#login-password");
    const emailErr = qs("#login-email-err"), passErr = qs("#login-password-err");
    if (!email || !pass) return;

    let ok = true;
    const ev = email.value.trim();
    if (!ev) ok = fieldError(email, emailErr, "Email wajib diisi.") && ok;
    else if (!validEmail(ev)) ok = fieldError(email, emailErr, "Format email belum benar.") && ok;
    else fieldError(email, emailErr, "");

    if (!pass.value) ok = fieldError(pass, passErr, "Password wajib diisi.") && ok;
    else fieldError(pass, passErr, "");

    if (!ok) { (email.classList.contains("bad") ? email : pass).focus(); return; }
    if (!(await ensureAuth())) return;

    const btn = qs("#login-submit");
    submitting = true;
    setLoading(btn, true, "Memproses…");
    try {
        await sdk.signInWithEmailAndPassword(auth, ev, pass.value);
        submitting = false;
        finishAuth(auth.currentUser, "login", false);
    } catch (err) {
        submitting = false;
        setLoading(btn, false);
        showAuthError(err);
        if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password" || err.code === "auth/user-not-found") {
            fieldError(pass, passErr, "Email atau password salah.");
        }
    }
}

/* ---------- Daftar email ---------- */
async function emailRegister(e) {
    e.preventDefault();
    if (submitting) return;
    hideAlert();
    const name = qs("#reg-name"), email = qs("#reg-email"), pass = qs("#reg-password"), confirm = qs("#reg-confirm"), terms = qs("#reg-terms");
    if (!name || !email || !pass || !confirm || !terms) return;

    const nameErr = qs("#reg-name-err"), emailErr = qs("#reg-email-err"), passErr = qs("#reg-password-err"), confirmErr = qs("#reg-confirm-err");
    let ok = true;
    const nv = name.value.trim(), ev = email.value.trim();

    if (nv.length < 2) ok = fieldError(name, nameErr, "Nama minimal 2 karakter.") && ok;
    else if (nv.length > 60) ok = fieldError(name, nameErr, "Nama maksimal 60 karakter.") && ok;
    else fieldError(name, nameErr, "");

    if (!ev) ok = fieldError(email, emailErr, "Email wajib diisi.") && ok;
    else if (!validEmail(ev)) ok = fieldError(email, emailErr, "Format email belum benar.") && ok;
    else fieldError(email, emailErr, "");

    if (pass.value.length < 8) ok = fieldError(pass, passErr, "Password minimal 8 karakter.") && ok;
    else fieldError(pass, passErr, "");

    if (!confirm.value) ok = fieldError(confirm, confirmErr, "Ulangi password terlebih dahulu.") && ok;
    else if (confirm.value !== pass.value) ok = fieldError(confirm, confirmErr, "Password tidak sama.") && ok;
    else fieldError(confirm, confirmErr, "");

    if (!terms.checked) {
        showAlert("Centang persetujuan Syarat &amp; Ketentuan sebelum membuat akun.", "error");
        ok = false;
    }

    if (!ok) return;
    if (!(await ensureAuth())) return;

    const btn = qs("#register-submit");
    submitting = true;
    setLoading(btn, true, "Membuat akun…");
    try {
        const cred = await sdk.createUserWithEmailAndPassword(auth, ev, pass.value);
        try {
            await sdk.updateProfile(cred.user, { displayName: nv });
        } catch (profileErr) {
            console.warn("Gagal menyimpan nama profil:", profileErr);
        }
        let verifySent = false;
        try {
            await sdk.sendEmailVerification(cred.user);
            verifySent = true;
        } catch (verifyErr) {
            console.warn("Gagal mengirim email verifikasi:", verifyErr);
        }
        submitting = false;
        finishAuth(cred.user, "register", verifySent);
    } catch (err) {
        submitting = false;
        setLoading(btn, false);
        showAuthError(err);
        if (err.code === "auth/email-already-in-use") fieldError(email, emailErr, "Email sudah terdaftar.");
        if (err.code === "auth/weak-password") fieldError(pass, passErr, "Password minimal 8 karakter.");
    }
}

/* ---------- Reset password ---------- */
async function resetPassword(e) {
    e.preventDefault();
    if (submitting) return;
    hideAlert();
    const email = qs("#reset-email"), errEl = qs("#reset-email-err");
    if (!email) return;
    const ev = email.value.trim();
    if (!ev) { fieldError(email, errEl, "Email wajib diisi."); email.focus(); return; }
    if (!validEmail(ev)) { fieldError(email, errEl, "Format email belum benar."); email.focus(); return; }
    fieldError(email, errEl, "");
    if (!(await ensureAuth())) return;

    const btn = qs("#reset-submit");
    submitting = true;
    setLoading(btn, true, "Mengirim…");
    try {
        await sdk.sendPasswordResetEmail(auth, ev);
        submitting = false;
        setLoading(btn, false);
        showAlert("Jika email tersebut terdaftar, tautan reset password sudah dikirim. Periksa inbox dan folder spam.", "ok");
        email.value = "";
    } catch (err) {
        submitting = false;
        setLoading(btn, false);
        if (err.code === "auth/user-not-found") {
            showAlert("Jika email tersebut terdaftar, tautan reset password sudah dikirim. Periksa inbox dan folder spam.", "ok");
            email.value = "";
        } else if (err.code === "auth/invalid-email") {
            fieldError(email, errEl, "Format email belum benar.");
        } else {
            showAuthError(err);
        }
    }
}

/* ---------- Event binding ---------- */
function bindPasswordToggles() {
    document.addEventListener("click", e => {
        const btn = e.target.closest("[data-pw]");
        if (!btn) return;
        const input = document.getElementById(btn.dataset.pw);
        if (!input) return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.setAttribute("aria-pressed", show ? "true" : "false");
        btn.setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
    });
}

function setAuthMode(nextMode) {
    mode = nextMode === "register" ? "register" : "login";
    const loginForm = qs("#login-form"), registerForm = qs("#register-form"), resetForm = qs("#reset-form");
    if (loginForm) loginForm.hidden = mode !== "login";
    if (registerForm) registerForm.hidden = mode !== "register";
    if (resetForm) resetForm.hidden = true;
    const title = qs("#auth-title"), eyebrow = qs("#auth-eyebrow"), desc = qs("#auth-description");
    if (title) title.textContent = mode === "register" ? "Buat akun BebasShop" : "Masuk ke akunmu";
    if (eyebrow) eyebrow.textContent = mode === "register" ? "Akun baru" : "Akun BebasShop";
    if (desc) desc.textContent = mode === "register" ? "Daftar menggunakan email atau akun Google." : "Gunakan email dan password, atau lanjutkan dengan akun Google.";
    [qs("#google-btn"), qs(".auth-sep")].forEach(el => { if (el) el.hidden = false; });
    hideAlert();
}

function bindForms() {
    document.addEventListener("click", e => {
        const modeBtn = e.target.closest("[data-auth-mode]");
        if (modeBtn) setAuthMode(modeBtn.dataset.authMode);
    });
    const loginForm = qs("#login-form");
    const registerForm = qs("#register-form");
    const resetForm = qs("#reset-form");

    if (loginForm) loginForm.addEventListener("submit", emailLogin);
    if (registerForm) registerForm.addEventListener("submit", emailRegister);
    if (resetForm) resetForm.addEventListener("submit", resetPassword);
    if (googleBtn) googleBtn.addEventListener("click", googleAuth);

    ["login-email", "login-password", "reg-name", "reg-email", "reg-password", "reg-confirm", "reset-email"].forEach(id => {
        const input = qs("#" + id);
        if (!input) return;
        const err = qs("#" + id + "-err");
        const clear = () => {
            if (input.classList.contains("bad")) fieldError(input, err, "");
        };
        input.addEventListener("input", clear);
        input.addEventListener("blur", clear);
    });

    const forgotBtn = qs("#forgot-btn");
    const resetBack = qs("#reset-back");
    if (forgotBtn && loginForm && resetForm) {
        forgotBtn.addEventListener("click", () => {
            hideAlert();
            loginForm.hidden = true;
            resetForm.hidden = false;
            [qs("#google-btn"), qs(".auth-sep"), qs(".auth-foot")].forEach(el => { if (el) el.hidden = true; });
            const re = qs("#reset-email");
            const le = qs("#login-email");
            if (re && le && !re.value) re.value = le.value.trim();
            if (re) re.focus();
        });
    }
    if (resetBack && loginForm && resetForm) {
        resetBack.addEventListener("click", () => {
            hideAlert();
            resetForm.hidden = true;
            loginForm.hidden = false;
            [qs("#google-btn"), qs(".auth-sep"), qs(".auth-foot")].forEach(el => { if (el) el.hidden = false; });
            const p = qs("#login-password");
            if (p) p.focus();
        });
    }

    const logout = qs("#signed-logout");
    if (logout) {
        logout.addEventListener("click", async () => {
            if (!(await ensureAuth())) return;
            try {
                await sdk.signOut(auth);
                toast("Kamu sudah keluar");
                hideAlert();
                if (window.setAppView) window.setAppView("auth");
            } catch (err) {
                friendlyNonAuthError(err);
            }
        });
    }
}

/* ---------- Start ---------- */
bindPasswordToggles();
setAuthMode("login");
bindForms();
if (location.protocol === "file:") {
    showAlert("Halaman ini dibuka langsung dari file (<code>file://</code>), sehingga login Firebase tidak bisa jalan. Jalankan lewat server lokal: buka terminal di folder website lalu ketik <code>npx serve .</code> atau <code>python -m http.server 8080</code>, kemudian buka <code>http://localhost:8080/index.html</code>.", "error");
} else if (!configured) {
    setAlertError("Login belum aktif: konfigurasi Firebase belum diisi di firebase-config.js.", false);
} else {
    readyPromise = initFirebase();
}
