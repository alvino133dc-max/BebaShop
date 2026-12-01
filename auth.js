/* ============================================================
   Login Google (Firebase Auth) + dashboard profil
   ============================================================ */
const cfg = window.FIREBASE_CONFIG || {};
const REQUIRED = ["apiKey", "authDomain", "projectId", "appId"];
const configured = REQUIRED.every(k => typeof cfg[k] === "string" && cfg[k].trim() && !/^PASTE/i.test(cfg[k]));

const qs = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = n => (window.BS && window.BS.icon ? window.BS.icon(n) : "");
const toast = (m, ms) => { if (window.BS && window.BS.toast) window.BS.toast(m, ms); };
const fmt = n => (window.BS && window.BS.fmt ? window.BS.fmt(n) : "Rp" + Math.round(Number(n) || 0).toLocaleString("id-ID"));

const btn = qs("#ba");
const modal = qs("#mu");
const overlay = qs("#ovu");

let auth = null;
let sdk = null;
let user = null;
let firstState = true;
let welcomeHandled = false;

/* ---------- gerbang login: wajib masuk dulu ---------- */
function goLogin() { if (window.setAppView) window.setAppView("auth"); }
function openGate() { document.documentElement.classList.remove("auth-gate"); if (window.setAppView) window.setAppView("shop"); }

/* ---------- util ---------- */
function initials(name) {
    const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
    return ((parts[0] || "?")[0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}
function firstName(name) {
    return String(name || "Kak").trim().split(/\s+/)[0];
}
function safePhoto(url) {
    return typeof url === "string" && /^https:\/\//i.test(url) ? url : "";
}
function joinedDate(iso) {
    try {
        const d = new Date(iso);
        return isNaN(d) ? "—" : d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) {
        return "—";
    }
}
function read(key, def) {
    try {
        return JSON.parse(localStorage.getItem(key)) || def;
    } catch (e) {
        return def;
    }
}
function avatarHTML(u, cls) {
    const name = u.displayName || u.email || "Pengguna";
    const photo = safePhoto(u.photoURL);
    if (photo) {
        return `<img class="${cls}" src="${esc(photo)}" alt="Foto profil ${esc(name)}" referrerpolicy="no-referrer" data-name="${esc(name)}">`;
    }
    return `<span class="${cls} uinit" aria-hidden="true">${esc(initials(name))}</span>`;
}
function wireAvatarFallback(root) {
    root.querySelectorAll("img[data-name]").forEach(img => {
        img.addEventListener("error", () => {
            const span = document.createElement("span");
            span.className = img.className + " uinit";
            span.setAttribute("aria-hidden", "true");
            span.textContent = initials(img.dataset.name);
            img.replaceWith(span);
        }, { once: true });
    });
}
function focusModal() {
    requestAnimationFrame(() => {
        const x = overlay && overlay.querySelector(".x");
        if (x) x.focus();
    });
}

/* ---------- header button ---------- */
function renderButton() {
    if (!btn) return;
    if (user) {
        btn.classList.add("signed");
        btn.setAttribute("aria-label", "Buka dashboard akun " + (user.displayName || user.email || ""));
        btn.innerHTML = avatarHTML(user, "avt") + `<span class="t"> ${esc(firstName(user.displayName || user.email))}</span>`;
    } else {
        btn.classList.remove("signed");
        btn.setAttribute("aria-label", "Masuk atau daftar akun");
        btn.innerHTML = icon("user") + `<span class="t"> Masuk</span>`;
    }
    wireAvatarFallback(btn);
}

/* ---------- panduan setup ---------- */
function openHelp(reason) {
    if (!modal || !overlay) return;
    if (window.BS && window.BS.closePanels) window.BS.closePanels();
    modal.innerHTML = `<button class="x" data-close="ovu" aria-label="Tutup">${icon("close")}</button>
<h2>Aktifkan Login</h2>
<p style="margin-top:0">${esc(reason)}</p>
<ol class="steps">
<li>Buka <b>console.firebase.google.com</b>, buat project baru atau pilih yang sudah ada.</li>
<li>Masuk ke <b>Authentication → Get started</b>, lalu di <b>Sign-in method</b> aktifkan <b>Google</b> dan <b>Email/Password</b>.</li>
<li>Buka <b>Project settings → Your apps</b>, tambahkan aplikasi <b>Web</b>, lalu salin objek <code>firebaseConfig</code>.</li>
<li>Tempel konfigurasi tersebut ke file <code>firebase-config.js</code> di folder website ini.</li>
<li>Di <b>Authentication → Settings → Authorized domains</b>, pastikan <code>localhost</code> dan domain hosting-mu terdaftar.</li>
<li>Jalankan website lewat server lokal, jangan buka file HTML langsung: buka terminal di folder ini lalu jalankan <code>npx serve .</code> atau <code>python -m http.server 8080</code>.</li>
</ol>
<div class="note">Setelah Authentication aktif, tombol <b>Masuk</b> membuka halaman login dan pendaftaran akun.</div>
<a class="btn" style="display:inline-block;text-decoration:none" href="https://console.firebase.google.com/" target="_blank" rel="noopener">Buka Firebase Console</a>`;
    overlay.classList.add("on");
    focusModal();
}

/* ---------- dashboard ---------- */
function openDashboard() {
    if (!user || !overlay) return;
    if (window.BS && window.BS.closePanels) window.BS.closePanels();
    drawDashboard();
    overlay.classList.add("on");
    focusModal();
}

function drawDashboard() {
    if (!modal || !user) return;
    const orders = read("sk_ord", []);
    const wish = read("sk_wish", []);
    const cart = read("sk_cart", []);
    const cartQty = cart.reduce((s, x) => s + (Number(x.q) || 0), 0);
    const spent = orders.filter(o => o.status !== "Dibatalkan").reduce((s, o) => s + (Number(o.total) || 0), 0);
    const recent = orders.slice(0, 3);
    const provider = user.providerData && user.providerData[0] && user.providerData[0].providerId === "google.com" ? "Google" : (user.providerData && user.providerData[0] && user.providerData[0].providerId) || "Google";
    const passwordLogin = (user.providerData || []).some(p => p.providerId === "password");
    const created = user.metadata && user.metadata.creationTime ? joinedDate(user.metadata.creationTime) : "—";
    const lastIn = user.metadata && user.metadata.lastSignInTime ? joinedDate(user.metadata.lastSignInTime) : "—";
    const name = user.displayName || "Pengguna BebasShop";
    const verifyNote = passwordLogin && !user.emailVerified
        ? `<div class="note verify-note">Email <b>${esc(user.email || "")}</b> belum diverifikasi. <button class="linkbtn" data-uverify>Kirim ulang verifikasi</button></div>`
        : "";

    const ordersHTML = recent.length ? recent.map(o => {
        const off = o.status === "Dibatalkan";
        return `<div class="uord"><div><b>${esc(o.id)}</b><small>${esc(o.date || "")} · ${esc(o.pay || "COD")}</small></div><div><b>${fmt(o.total)}</b><br><span class="ust ${off ? "off" : ""}">${esc(o.status || "-")}</span></div></div>`;
    }).join("") : `<div class="empty" style="padding:22px 10px">Belum ada pesanan.<br>Yuk mulai belanja!</div>`;

    modal.innerHTML = `<button class="x" data-close="ovu" aria-label="Tutup">${icon("close")}</button>
<div class="uhero">
  ${avatarHTML(user, "uav")}
  <div style="min-width:0;position:relative;z-index:1">
    <h2>${esc(name)}</h2>
    <p>${esc(user.email || "Email tidak tersedia")}</p>
    <span class="uchip">${icon("user")} Akun ${esc(provider === "google.com" ? "Google" : provider)}</span>
  </div>
</div>
<div class="ustats">
  <div><b>${orders.length}</b><span>Pesanan</span></div>
  <div><b>${wish.length}</b><span>Favorit</span></div>
  <div><b>${cartQty}</b><span>Isi keranjang</span></div>
  <div><b>${fmt(spent)}</b><span>Total belanja</span></div>
</div>
<h3>Pesanan terakhir</h3>
${ordersHTML}
<small class="usmall">Menampilkan pesanan yang tersimpan di perangkat ini.</small>
<h3>Informasi akun</h3>
<div class="uinfo">
  <div><span>Nama</span><b>${esc(name)}</b></div>
  <div><span>Email</span><b>${esc(user.email || "—")}</b></div>
  <div><span>Metode masuk</span><b>${esc(provider === "google.com" ? "Google" : provider)}</b></div>
  <div><span>Status email</span><b>${user.emailVerified ? "Terverifikasi" : "Belum terverifikasi"}</b></div>
  <div><span>Bergabung</span><b>${esc(created)}</b></div>
  <div><span>Terakhir masuk</span><b>${esc(lastIn)}</b></div>
  <div><span>ID akun</span><b title="${esc(user.uid)}">${esc(user.uid.slice(0, 14))}…</b></div>
</div>
${verifyNote}
<h3 class="udash-heading">Menu dashboard</h3>
<div class="udash-menu">
  <button class="udash-card" type="button" data-udetails>
    <span class="udash-icon">👤</span><span><b>Profil akun</b><small>Lihat informasi dan detail akun</small></span><span class="udash-arrow">›</span>
  </button>
  <button class="udash-card" type="button" data-ucart>
    <span class="udash-icon">🛒</span><span><b>Keranjang</b><small>${cartQty} produk menunggu dibeli</small></span><span class="udash-arrow">›</span>
  </button>
  <button class="udash-card" type="button" data-uorders>
    <span class="udash-icon">📦</span><span><b>Pesanan saya</b><small>${orders.length} pesanan tercatat</small></span><span class="udash-arrow">›</span>
  </button>
  <button class="udash-card" type="button" data-uwish>
    <span class="udash-icon">♡</span><span><b>Produk favorit</b><small>${wish.length} produk tersimpan</small></span><span class="udash-arrow">›</span>
  </button>
</div>
<div class="uact">
  <button class="btn o danger" data-usignout>Keluar dari akun</button>
</div>`;
    wireAvatarFallback(modal);
}

function closeDashboard() {
    if (overlay) overlay.classList.remove("on");
}

/* ---------- auth flow ---------- */
function handleAuthError(err) {
    const code = (err && err.code) || "";
    console.error("Firebase Auth:", err);
    const map = {
        "auth/popup-closed-by-user": "Login dibatalkan.",
        "auth/cancelled-popup-request": "Login dibatalkan.",
        "auth/popup-blocked": "Popup login diblokir browser. Izinkan popup lalu coba lagi.",
        "auth/operation-not-allowed": "Provider Google belum diaktifkan di Firebase Console.",
        "auth/invalid-api-key": "API key Firebase tidak valid. Periksa firebase-config.js.",
        "auth/network-request-failed": "Koneksi gagal. Periksa internet lalu coba lagi.",
        "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi beberapa saat lagi.",
        "auth/account-exists-with-different-credential": "Email ini sudah terdaftar dengan metode login lain."
    };
    if (code === "auth/unauthorized-domain") {
        openHelp("Domain ini belum diizinkan untuk login Google. Tambahkan domain website ke Authorized domains di Firebase Console.");
        return;
    }
    if (code === "auth/configuration-not-found") {
        openHelp("Firebase Authentication belum diaktifkan untuk project ini. Buka Firebase Console → Authentication → Get started, lalu aktifkan provider Google.");
        return;
    }
    if (code === "auth/invalid-api-key" || code === "auth/operation-not-allowed") {
        openHelp(map[code]);
        return;
    }
    toast(map[code] || "Gagal masuk dengan Google. Coba lagi.", 3200);
}

async function doSignOut() {
    if (!auth || !sdk) return;
    if (!confirm("Keluar dari akun " + (user && user.email ? user.email : "") + "?")) return;
    try {
        await sdk.signOut(auth);
        closeDashboard();
        toast("Kamu sudah keluar");
    } catch (err) {
        handleAuthError(err);
    }
}

function showOrders() {
    if (typeof window.drawOrders === "function") window.drawOrders();
    const ovo = qs("#ovo");
    if (ovo) ovo.classList.add("on");
}

function onAccountClick() {
    if (user) {
        openDashboard();
        return;
    }
    if (window.setAppView) window.setAppView("auth");
}

async function resendVerification() {
    if (!auth || !sdk || !auth.currentUser) return;
    try {
        await sdk.sendEmailVerification(auth.currentUser);
        toast("Email verifikasi sudah dikirim. Cek inbox atau folder spam.", 3500);
    } catch (err) {
        handleAuthError(err);
    }
}

function handleReturn() {
    if (welcomeHandled || !user) return;
    const params = new URLSearchParams(location.search);
    const daftar = params.has("daftar");
    const masuk = params.has("masuk");
    const verify = params.has("verify");
    const akun = params.get("akun") === "1";
    if (!daftar && !masuk && !verify && !akun) return;

    welcomeHandled = true;
    const saved = sessionStorage.getItem("bs_hello") || "";
    sessionStorage.removeItem("bs_hello");
    const name = firstName(user.displayName || saved || user.email);
    if (daftar) {
        toast("Akun berhasil dibuat, " + name + "!" + (verify ? " Cek email untuk verifikasi." : ""), 4200);
    } else if (masuk) {
        toast("Selamat datang, " + name + "! 👋", 3200);
    }
    if (akun) openDashboard();

    ["akun", "daftar", "masuk", "verify"].forEach(k => params.delete(k));
    const q = params.toString();
    try {
        history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
    } catch (e) { }
}

function applyUser(u) {
    user = u;
    window.BS_USER = u ? { uid: u.uid, name: u.displayName || "", email: u.email || "", photo: u.photoURL || "" } : null;
    renderButton();

    const nm = qs("#nm");
    if (u && nm && !nm.value.trim() && u.displayName) nm.value = u.displayName;

    if (overlay && overlay.classList.contains("on")) {
        if (u) drawDashboard();
        else overlay.classList.remove("on");
    }
    if (!firstState && u) toast("Halo, " + firstName(u.displayName || u.email) + "! 👋");
    firstState = false;
    if (u) handleReturn();
}

async function initFirebase() {
    try {
        const [appMod, authMod] = await Promise.all([
            import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
            import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js")
        ]);
        const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
        auth = authMod.getAuth(app);
        sdk = authMod;
        authMod.onAuthStateChanged(auth, u => {
            if (!u) {            // belum masuk / sudah keluar -> ke halaman login
                goLogin();
                return;
            }
            openGate();          // sudah masuk -> tampilkan toko
            applyUser(u);
        });
    } catch (err) {
        console.error("Firebase init gagal:", err);
        auth = null;
        sdk = null;
        goLogin();               // halaman login akan menampilkan pesan errornya
    }
}

/* ---------- events ---------- */
if (btn) {
    renderButton();
    btn.addEventListener("click", onAccountClick);
}

if (modal) {
    modal.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.hasAttribute("data-udetails")) {
            const info = modal.querySelector(".uinfo");
            if (info) info.scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (b.hasAttribute("data-uorders")) {
            closeDashboard();
            showOrders();
        } else if (b.hasAttribute("data-uwish")) {
            closeDashboard();
            if (window.BS) window.BS.showFavorites();
        } else if (b.hasAttribute("data-ucart")) {
            closeDashboard();
            if (typeof window.openCart === "function") window.openCart();
        } else if (b.hasAttribute("data-usignout")) {
            doSignOut();
        } else if (b.hasAttribute("data-uverify")) {
            resendVerification();
        }
    });
}

/* Tombol Back setelah keluar: halaman dari cache tetap harus dicek ulang */
window.addEventListener("pageshow", e => {
    if (e.persisted && auth && !auth.currentUser) goLogin();
});

if (configured) initFirebase();
else goLogin();
