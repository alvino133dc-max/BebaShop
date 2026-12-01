const IMG = {
    c1: "c1.jpg",
    c2: "c2.jpg",
    c3: "c3.jpg",
    c4: "c4.jpg",
    c5: "c5.jpg",
    c6: "c6.jpg",
    n7: "n7.jpg",
    n8: "n8.jpg",
    p1: "p1.jpg",
    p2: "p2.jpg",
    p3: "p3.jpg",
    p4: "p4.jpg",
    p5: "p5.jpg"
};
const IP = {
    cart: "M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM1 2v2h2l3.6 7.6-1.4 2.4A2 2 0 0 0 7 17h12v-2H7.4l1.1-2h7.5a2 2 0 0 0 1.7-1l3.6-6.5A1 1 0 0 0 20.4 4H5.2l-.9-2H1z",
    box: "M12 1.5 3 6v12l9 4.5 9-4.5V6l-9-4.5zm0 2.3 5.6 2.8L12 9.4 6.4 6.6 12 3.8zM5 8.3l6 3v8.4l-6-3V8.3zm14 0v8.4l-6 3v-8.4l6-3z",
    heart: "M12 21.3 10.6 20C5.4 15.3 2 12.2 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.7-3.4 6.8-8.6 11.5l-1.4 1.3z",
    truck: "M2 5a1 1 0 0 1 1-1h11v4h4l4 4.5V17h-2a3 3 0 0 1-6 0H9a3 3 0 0 1-6 0H2V5zm5 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm10 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM16 10v3h4l-2.6-3H16z",
    cash: "M2 6h20v12H2V6zm10 2.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM4.5 8a2 2 0 0 1-1 1v6a2 2 0 0 1 1 1h15a2 2 0 0 1 1-1V9a2 2 0 0 1-1-1h-15z",
    shield: "M12 1.5 3.5 4.8v6.3c0 5.2 3.6 9.6 8.5 11.4 4.9-1.8 8.5-6.2 8.5-11.4V4.8L12 1.5zm-1.2 14.7-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6z",
    ticket: "M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4V6zm10 2v2h2V8h-2zm0 3v2h2v-2h-2zm0 3v2h2v-2h-2z",
    bolt: "M13.5 1 4 13.5h6.2L9 23l10-12.8h-6.4L13.5 1z",
    star: "M12 2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6 5.9 20.9l1.2-6.9-5-4.8 6.9-.9L12 2z",
    close: "M5.7 4.3 12 10.6l6.3-6.3 1.4 1.4-6.3 6.3 6.3 6.3-1.4 1.4-6.3-6.3-6.3 6.3-1.4-1.4 6.3-6.3-6.3-6.3 1.4-1.4z",
    check: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.4 14.6-4.2-4.2 1.4-1.4 2.8 2.8 6-6 1.4 1.4-7.4 7.4z",
    user: "M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 12c4.42 0 8 2.24 8 5v3H4v-3c0-2.76 3.58-5 8-5z"
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${IP[n]}"/></svg>`;
document.querySelectorAll("[data-ic]").forEach(e => e.outerHTML = ic(e.dataset.ic));
const WA = "6288262667415";
const SH = {
    f: {
        n: "Olshop Femesyacristi",
        i: "F",
        d: "Bucket snack cantik untuk ulang tahun, wisuda, dan kejutan"
    },
    n: {
        n: "68 Royal Nails",
        i: "68",
        d: "Kuku palsu handmade, tinggal tempel"
    }
};

const P = [
    {
        id: 1,
        n: "Bucket Snack Hitam Choco Sponge + Nabati Wafer",
        s: "f",
        c: "Bucket Snack",
        p: 45000,
        o: 60000,
        sold: 312,
        r: 4.9,
        im: "p1",
        d: "Buket snack berbalut kertas hitam elegan dan pita biru. Isi Oishi Sponge Crunch coklat dan Nabati Wafer, plus kupu-kupu hologram."
    },
    {
        id: 2,
        n: "Bucket Snack Sky Blue Dilan Sandwich + Fullo + Crunchy",
        s: "f",
        c: "Bucket Snack",
        p: 48000,
        o: 65000,
        sold: 268,
        r: 4.9,
        im: "p2",
        d: "Buket bernuansa biru langit berisi Dilan Sandwich, Fullo Vanilla Milk, dan Garuda Crunchy Sea Salt. Cocok untuk hadiah manis."
    },
    {
        id: 3,
        n: "Bucket Snack Matcha Green Taro Net + Pilus",
        s: "f",
        c: "Bucket Snack",
        p: 50000,
        o: 68000,
        sold: 190,
        r: 4.8,
        im: "p3",
        d: "Perpaduan snack hijau: Taro Net Seaweed, Pilus, Gery Malkist Matcha Latte, dan Top Time Black Chocolate dalam kertas hijau sage."
    },
    {
        id: 4,
        n: "Mini Bucket Ceria Siip + Hello Panda + Sponge Strawberry",
        s: "f",
        c: "Bucket Snack",
        p: 35000,
        o: 45000,
        sold: 421,
        r: 4.8,
        im: "p4",
        d: "Buket mini ceria berkertas tosca dengan bunga dan kupu-kupu. Pas untuk hadiah guru atau teman."
    },
    {
        id: 5,
        n: "Bucket Snack Cream Matcha Sandwich + Jet-Z + Oreo",
        s: "f",
        c: "Bucket Snack",
        p: 42000,
        o: 55000,
        sold: 157,
        r: 4.7,
        im: "p5",
        d: "Buket pembungkus transparan krem, isi Dilan Matcha, Oishi Sponge Crunch, Jet-Z, Oreo, dan Hello Panda."
    },
    {
        id: 6,
        n: "Press On Nails Dusty Mauve Heart Cat Eye",
        s: "n",
        c: "Kuku Palsu",
        p: 75000,
        o: 99000,
        sold: 204,
        r: 4.9,
        im: "c1",
        d: "Warna mauve lembut dengan efek cat eye, aksen hati emas dan hiasan shell. Lengkap 10 kuku, kiri dan kanan."
    },
    {
        id: 7,
        n: "Press On Nails Red French Gold Line",
        s: "n",
        c: "Kuku Palsu",
        p: 79000,
        o: 105000,
        sold: 176,
        r: 4.8,
        im: "c2",
        d: "Merah berani dengan ujung french putih, garis emas, dan mutiara mungil. Bentuk almond."
    },
    {
        id: 8,
        n: "Press On Nails Butterfly Mauve 3D Flower",
        s: "n",
        c: "Kuku Palsu",
        p: 95000,
        o: 125000,
        sold: 98,
        r: 4.9,
        im: "c3",
        d: "Desain kupu-kupu glitter, bunga 3D, dan garis emas di atas dasar mauve. Cantik untuk pesta."
    },
    {
        id: 9,
        n: "Press On Nails Silver Chrome Black Star",
        s: "n",
        c: "Kuku Palsu",
        p: 89000,
        o: 115000,
        sold: 131,
        r: 4.8,
        im: "c4",
        d: "Hitam kebiruan dengan garis chrome perak, bintang, dan aksen putih. Tampilan edgy."
    },
    {
        id: 10,
        n: "Press On Nails Cherry Flower Cat Eye",
        s: "n",
        c: "Kuku Palsu",
        p: 85000,
        o: 110000,
        sold: 143,
        r: 4.9,
        im: "c5",
        d: "Merah cherry dengan bunga pink 3D dan hati cat eye. Manis dan tahan lama."
    },
    {
        id: 11,
        n: "Press On Nails Teal Gold Line Daisy",
        s: "n",
        c: "Kuku Palsu",
        p: 82000,
        o: 108000,
        sold: 117,
        r: 4.7,
        im: "c6",
        d: "Hijau teal berkilau, garis emas, bunga daisy, dan batu perak."
    },
    {
        id: 12,
        n: "Press On Nails Pink Ribbon French",
        s: "n",
        c: "Kuku Palsu",
        p: 72000,
        o: 95000,
        sold: 289,
        r: 5.0,
        im: "n7",
        d: "Pink glossy dengan ujung french putih dan pita merah halus. Lembut dan feminin."
    },
    {
        id: 13,
        n: "Set Duo Nails Valentine Bow + Cherry Red",
        s: "n",
        c: "Kuku Palsu",
        p: 139000,
        o: 185000,
        sold: 84,
        r: 4.9,
        im: "n8",
        d: "Dua set sekaligus: cherry red dengan pita emas, dan nude pink dengan hati, pita perak, serta bintang."
    }
];

const REV = [["Rina S.", "Barangnya cantik banget, sesuai foto!"], ["Dewi A.", "Dikemas rapi, penerima senang. Pasti repeat."], ["Putri M.", "Pengiriman cepat, penjual ramah."], ["Nadia K.", "Kualitas bagus untuk harga segini."]];
const VAR = {
    Snack: [["Reguler", 0], ["Jumbo +isi", 25000], ["Kartu ucapan", 3000]],
    Nails: [["XS", 0], ["S", 0], ["M", 0], ["L", 0], ["Custom ukuran", 10000]]
};
const VC = {
    f: "Snack",
    n: "Nails"
};
const fmt = n => "Rp" + Math.round(n).toLocaleString("id-ID");
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = s => document.querySelector(s);
const ld = (k, d) => {
    try {
        return JSON.parse(localStorage.getItem(k)) || d;
    }
    catch (e) {
        return d;
    }
};
const sv = (k, v) => {
    try {
        localStorage.setItem(k, JSON.stringify(v));
    }
    catch (e) { }
};

let cart = ld("sk_cart", []), wish = ld("sk_wish", []), orders = ld("sk_ord", []);

let st = {
    shop: "all",
    cat: "Semua",
    q: "",
    fav: false,
    sel: null,
    vi: 0,
    qty: 1,
    vc: null,
    ship: 15000,
    pay: "COD"
};
const disc = p => Math.round((1 - p.p / p.o) * 100);
/* Panel eksklusif: hanya satu modal/drawer aktif pada satu waktu. */
function closeAllPanels() {
    document.querySelectorAll(".ov.on").forEach(el => el.classList.remove("on"));
    const drawer = $("#dr");
    if (drawer) drawer.classList.remove("on");
    const menu = $("#menuDrawer");
    if (menu) menu.classList.remove("on");
    const backdrop = $("#menuBackdrop");
    if (backdrop) backdrop.classList.remove("on");
    const toggle = $("#menuToggle");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
}
function openPanel(id) {
    closeAllPanels();
    const panel = $("#" + id);
    if (panel) panel.classList.add("on");
}
function openShopProfile(shopId) {
    const shop = SH[shopId];
    if (!shop) return;
    const products = P.filter(p => p.s === shopId);
    const avgRating = products.length
      ? (products.reduce((sum, p) => sum + Number(p.r || 0), 0) / products.length).toFixed(1)
      : "—";
    const target = $("#mshop");
    target.innerHTML = `
      <button class="x" data-close="ovshop" aria-label="Tutup">${ic("close")}</button>
      <div class="shop-cover"><span class="shop-avatar-large">${esc(shop.i)}</span><div><span class="shop-label">PROFIL TOKO</span><h2>${esc(shop.n)}</h2><p>${esc(shop.d)}</p></div></div>
      <div class="shop-stats"><div><b>${products.length}</b><small>Produk</small></div><div><b>${avgRating}/5</b><small>Rata-rata rating produk</small></div><div><b>Medan</b><small>Pengiriman dari</small></div></div>
      <div class="shop-about"><h3>Tentang toko</h3><p>${esc(shop.d)}. Temukan produk pilihan dari ${esc(shop.n)} di BebasShop.</p><p class="shop-note">Informasi profil ini merupakan informasi toko yang ditampilkan oleh website.</p></div>
      <div class="shop-products-head"><h3>Produk dari toko ini</h3><button class="btn o" data-shop-products="${shopId}">Lihat semua</button></div>
      <div class="grid shop-products">${products.slice(0,4).map(card).join("")}</div>`;
    openPanel("ovshop");
}

const toast = (m, ms) => {
    const t = $("#ts");
    t.textContent = m;
    t.classList.add("on");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.classList.remove("on"), ms || 1800);
};
const stars = r => `<span class=star>${ic("star")}</span> ` + r.toFixed(1);

function card(p) {
    return `<article class=pc data-id=${p.id} tabindex=0><div class=im><img src="${IMG[p.im]}" alt="${p.n}" loading=lazy></div><span class=tag>-${disc(p)}%</span><button class="hrt ${wish.includes(p.id) ? "on" : ""}" data-w=${p.id} aria-label="Favorit">${ic("heart")}</button><div class=b><h3>${p.n}</h3><button type="button" class="mall" data-shop-profile="${p.s}">${SH[p.s].n}</button><div><span class=pr>${fmt(p.p)}</span><span class=old>${fmt(p.o)}</span></div><div class=meta><span>${stars(p.r)}</span><span>${p.sold} terjual</span></div></div></article>`;
}

function list() {
    let a = P.filter(p => (st.shop == "all" || p.s == st.shop) && (st.cat == "Semua" || p.c == st.cat) && (!st.fav || wish.includes(p.id)));
    const q = st.q.toLowerCase();
    if (q)
        a = a.filter(p => (p.n + p.c + SH[p.s].n + p.d).toLowerCase().includes(q));
    const rf = +$("#rf").value;
    a = a.filter(p => p.r >= rf);
    const s = $("#so").value;
    a.sort((x, y) => s == "lo" ? x.p - y.p : s == "hi" ? y.p - x.p : s == "rt" ? y.r - x.r : s == "new" ? y.id - x.id : y.sold - x.sold);
    return a;
}

function renderGrid() {
    const a = list();
    $("#grid").innerHTML = a.length ? a.map(card).join("") : "<div class=empty style='grid-column:1/-1'>Tidak ada produk yang cocok. Ubah kata kunci atau filter.</div>";
    $("#cc").textContent = a.length + " produk";
    $("#ct").textContent = st.fav ? "Produk Favorit" : st.shop == "all" ? "Semua Produk" : SH[st.shop].n;
    $("#bwn").textContent = wish.length;
}

function renderShops() {
    $("#shops").innerHTML = [["all", "BebasShop", "Semua toko dalam satu tempat"], ["f", SH.f.n, SH.f.d], ["n", SH.n.n, SH.n.d]].map(([k, n, d]) => `<div class="shop ${st.shop == k ? "on" : ""}"><span class=av>${k == "all" ? "S" : SH[k].i}</span><span><b>${n}</b><small>${d}</small></span>${k === "all" ? `<button type="button" class="shop-action" data-s="all">Lihat produk</button>` : `<button type="button" class="shop-action" data-shop-profile="${k}">Profil toko</button>`}</div>`).join("");
}

function renderCats() {
    $("#cats").innerHTML = ["Semua", "Bucket Snack", "Kuku Palsu"].map(c => `<button class="${st.cat == c ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
}

function renderFlash() {
    $("#frow").innerHTML = [...P].sort((a, b) => disc(b) - disc(a)).slice(0, 7).map(card).join("");
}

const slides = [["Bucket snack, hadiah yang bikin senyum", "Rangkaian snack favorit dalam buket cantik. Pilih warna, kami rangkai.", "p2", "f"], ["Kuku cantik tanpa salon", "Press on nails handmade dengan desain cat eye, bunga 3D, dan pita.", "c3", "n"], ["Diskon sampai 30%", "Pakai kode SKY10 untuk potongan tambahan 10%.", "p3", "all"]];

let si = 0;

function renderHero() {
    $("#hero").innerHTML = slides.map((s, i) => `<div class="slide ${i == si ? "on" : ""}"><div><h1>${s[0]}</h1><p>${s[1]}</p><button class=cta data-go=${s[3]}>Belanja sekarang</button></div><img src="${IMG[s[2]]}" alt=""></div>`).join("") + `<div class=dots>${slides.map((_, i) => `<i class="${i == si ? "on" : ""}" data-d=${i}></i>`).join("")}</div>`;
}
setInterval(() => {
    si = (si + 1) % slides.length;
    renderHero();
}, 5500);

function tick() {
    const e = new Date(), n = new Date(e);
    n.setHours(23, 59, 59, 0);
    let s = Math.floor((n - e) / 1000);
    const z = v => String(v).padStart(2, "0");
    $("#cd").innerHTML = `Berakhir <span>${z(Math.floor(s / 3600))}</span>:<span>${z(Math.floor(s % 3600 / 60))}</span>:<span>${z(s % 60)}</span>`;
}
setInterval(tick, 1000);
tick();

/* produk */

function openP(id) {
    const p = P.find(x => x.id == id);
    st.sel = p;
    st.vi = 0;
    st.qty = 1;
    st.vc = VAR[VC[p.s]];
    drawP();
    openPanel("ovp");
}

function drawP() {
    const p = st.sel, v = st.vc[st.vi];
    const price = p.p + v[1];
    $("#mp").innerHTML = `<button class=x data-close=ovp aria-label=Tutup>${ic("close")}</button><div class=pd><img src="${IMG[p.im]}" alt="${p.n}"><div><h2>${p.n}</h2><div>${stars(p.r)} · ${p.sold} terjual · ${p.r >= 4.8 ? "Top rating" : "Terpercaya"}</div>
 <div style="background:var(--bg);border-radius:12px;padding:10px 14px;margin:10px 0"><span class=pr style="font-size:26px">${fmt(price)}</span><span class=old>${fmt(p.o + v[1])}</span> <span class=tag style="position:static;display:inline-block;border-radius:6px">-${disc(p)}%</span></div>
 <p style="margin:0 0 8px">${p.d}</p><b>${st.vc == VAR.Snack ? "Pilihan" : "Ukuran"}</b><div class=chips>${st.vc.map((x, i) => `<button class="${i == st.vi ? "on" : ""}" data-v=${i}>${x[0]}${x[1] ? " (+" + fmt(x[1]) + ")" : ""}</button>`).join("")}</div>
 <b>Jumlah</b> <div class=qty><button data-q=-1>−</button><span>${st.qty}</span><button data-q=1>+</button></div>
 <div style="display:flex;gap:10px;margin:16px 0;flex-wrap:wrap"><button class="btn o" data-add=0>+ Keranjang</button><button class=btn data-add=1>Beli Sekarang</button><button class="btn s" data-wl=${p.id}>${ic("heart")} ${wish.includes(p.id) ? "Difavoritkan" : "Favorit"}</button></div>
 <small style="color:var(--mute)">Dijual oleh <b>${SH[p.s].n}</b> · Dikirim dari Medan</small></div></div>
 <h3>Ulasan Pembeli</h3>${REV.map(r => `<div class=rv><b>${r[0]} <span class=star>${ic("star").repeat(5)}</span></b>${r[1]}</div>`).join("")}
 <h3>Produk Lainnya dari Toko Ini</h3><div class=row>${P.filter(x => x.s == p.s && x.id != p.id).slice(0, 5).map(card).join("")}</div>`;
}

function addCart(buy) {
    const p = st.sel, v = st.vc[st.vi], k = p.id + "|" + v[0], e = cart.find(x => x.k == k);
    if (e)
        e.q += st.qty;
    else
        cart.push({
            k,
            id: p.id,
            v: v[0],
            vp: v[1],
            q: st.qty
        });
    sv("sk_cart", cart);
    badge();
    if (buy) {
        $("#ovp").classList.remove("on");
        openCart();
        checkout();
    }
    else
        toast("Masuk keranjang");
}
const badge = () => $("#bcn").textContent = cart.reduce((s, x) => s + x.q, 0);

/* keranjang */
const sub = () => cart.reduce((s, x) => s + (P.find(p => p.id == x.id).p + x.vp) * x.q, 0);

function openCart() {
    closeAllPanels();
    drawCart();
    $("#dr").classList.add("on");
}

function drawCart() {
    const l = $("#cl"), f = $("#cf");
    if (!cart.length) {
        l.innerHTML = "<div class=empty>Keranjang masih kosong.<br>Yuk pilih bucket snack atau kuku favoritmu.</div>";
        f.innerHTML = "";
        return;
    }
    l.innerHTML = cart.map((x, i) => {
        const p = P.find(a => a.id == x.id);
        return `<div class=ci><img src="${IMG[p.im]}" alt=""><div><b style="font-size:13.5px">${p.n}</b><br><small>${x.v} · ${SH[p.s].n}</small><br><span class=pr style="font-size:14px">${fmt(p.p + x.vp)}</span></div><div style="text-align:right"><div class=qty><button data-cq=${i},-1>−</button><span>${x.q}</span><button data-cq=${i},1>+</button></div><br><button data-rm=${i} style="color:var(--red);background:none;font-size:12px">Hapus</button></div></div>`;
    }).join("");
    f.innerHTML = `<div class=tot><span>Subtotal</span><b>${fmt(sub())}</b></div><button class="btn" style="width:100%;margin-top:8px" data-co=1>Checkout</button>`;
}

/* checkout */

let vch = null;

function totals() {
    const s = sub();
    let ship = st.ship, d = 0;
    if (s >= 100000)
        ship = Math.max(0, ship - 15000);
    if (vch == "SKY10")
        d = Math.min(20000, s * .1);
    if (vch == "ONGKIRGRATIS")
        ship = 0;
    return {
        s,
        ship,
        d,
        t: s + ship - d
    };
}

function checkout() {
    if (!cart.length)
        return toast("Keranjang kosong");
    openPanel("ovk");
    drawCo();
}

function drawCo() {
    const t = totals();
    $("#mk").innerHTML = `<button class=x data-close=ovk aria-label=Tutup>${ic("close")}</button><h2>Checkout</h2>
 <div class=fg><div><label for=nm>Nama penerima</label><input id=nm value="${esc(ld("sk_nm", "") || (window.BS_USER && window.BS_USER.name) || "")}"><small class=err id=e-nm></small></div><div><label for=hp>No. WhatsApp</label><input id=hp inputmode=tel placeholder="08xxxxxxxxxx" value="${esc(ld("sk_hp", ""))}"><small class=err id=e-hp></small></div><div class=f><label for=ad>Alamat lengkap</label><textarea id=ad rows=2 placeholder="Jalan, nomor rumah, kelurahan, kecamatan, kota">${esc(ld("sk_ad", ""))}</textarea><small class=err id=e-ad></small></div></div>
 <label>Pengiriman</label>${[["Hemat", 9000, "3-5 hari"], ["Reguler", 15000, "2-3 hari"], ["Express", 25000, "Hari ini / besok"]].map(o => `<label class="opt ${st.ship == o[1] ? "on" : ""}"><input type=radio name=sh data-ship=${o[1]} ${st.ship == o[1] ? "checked" : ""}><span style="flex:1"><b>${o[0]}</b> <small>${o[2]}</small></span><b>${fmt(o[1])}</b></label>`).join("")}
 <label>Pembayaran</label>${["COD", "Transfer Bank", "QRIS", "E-Wallet"].map(o => `<label class="opt ${st.pay == o ? "on" : ""}"><input type=radio name=py data-pay="${o}" ${st.pay == o ? "checked" : ""}>${o == "COD" ? "Bayar di Tempat (COD)" : o}</label>`).join("")}
 ${window.BS_USER ? `<div class=acc-note>${ic("user")}<span>Masuk sebagai <b>${esc(window.BS_USER.email)}</b> · pesanan tercatat di perangkat ini</span></div>` : ""}
 <div style="background:var(--bg);border-radius:12px;padding:12px;margin:14px 0">${cart.map(x => {
        const p = P.find(a => a.id == x.id);
        return `<div class=tot><span>${p.n.slice(0, 34)}… ×${x.q}</span><span>${fmt((p.p + x.vp) * x.q)}</span></div>`;
    }).join("")}<hr style="border:0;border-top:1px solid var(--line)"><div class=tot><span>Subtotal</span><span>${fmt(t.s)}</span></div><div class=tot><span>Ongkir${t.s >= 100000 ? " (potongan gratis ongkir)" : ""}</span><span>${fmt(t.ship)}</span></div><div class=tot><span>Diskon</span><span>-${fmt(t.d)}</span></div><div class="tot g"><span>Total</span><span>${fmt(t.t)}</span></div></div>
 <button class=btn style="width:100%" data-place=1>Buat Pesanan</button>`;
}

const VAL = {
    nm: v => {
        if (!v) return "Nama belum diisi.";
        if (/\d/.test(v)) return "Nama salah: tidak boleh mengandung angka.";
        if (!/^[A-Za-z\u00C0-\u024F .'-]+$/.test(v)) return "Nama salah: hanya boleh huruf, spasi, titik, atau apostrof.";
        if (v.replace(/[^A-Za-z\u00C0-\u024F]/g, "").length < 3) return "Nama terlalu pendek (minimal 3 huruf).";
        return "";
    },
    hp: v => {
        if (!v) return "Nomor WhatsApp belum diisi.";
        if (/[^\d+\s-]/.test(v)) return "Nomor salah: hanya boleh angka (contoh 081234567890).";
        const d = v.replace(/[\s-]/g, "").replace(/^\+/, "");
        if (/\+/.test(d)) return "Nomor salah: tanda + hanya boleh di awal.";
        if (!/^(0|62)/.test(d)) return "Nomor salah: harus diawali 08 atau +62.";
        if (!/^(08|628)/.test(d)) return "Nomor salah: nomor seluler Indonesia diawali 08 atau +628.";
        const len = d.startsWith("62") ? d.length - 2 : d.length - 1;
        if (len < 9) return "Nomor kurang lengkap, terlalu pendek (minimal 10 digit).";
        if (len > 12) return "Nomor terlalu panjang, periksa kembali (maksimal 13 digit).";
        return "";
    },
    ad: v => {
        if (!v) return "Alamat belum diisi.";
        if (v.length < 15) return "Alamat kurang lengkap (minimal 15 karakter: jalan, nomor, kelurahan, kota).";
        if (v.trim().split(/\s+/).length < 3) return "Alamat kurang lengkap, tulis lebih detail.";
        if (!/[A-Za-z]/.test(v)) return "Alamat salah: harus berisi nama jalan atau daerah.";
        return "";
    }
};

function checkField(k, focus) {
    const el = $("#" + k), er = $("#e-" + k);
    if (!el || !er) return true;
    const msg = VAL[k](el.value.trim());
    er.textContent = msg ? "⚠ " + msg : "";
    el.classList.toggle("bad", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg && focus) el.focus();
    return !msg;
}

function validateAll() {
    const bad = ["nm", "hp", "ad"].filter(k => !checkField(k, false));
    if (bad.length) {
        const names = { nm: "nama", hp: "nomor WhatsApp", ad: "alamat" };
        $("#" + bad[0]).focus();
        toast("Periksa lagi: " + bad.map(k => names[k]).join(", ") + " belum benar");
        return false;
    }
    return true;
}

function place() {
    const nm = $("#nm").value.trim(), hp = $("#hp").value.trim(), ad = $("#ad").value.trim();
    if (!validateAll())
        return;
    sv("sk_nm", nm);
    sv("sk_hp", hp);
    sv("sk_ad", ad);
    const t = totals(), id = "SKY" + Date.now().toString().slice(-8);
    const o = {
        id,
        date: new Date().toLocaleString("id-ID"),
        items: cart.map(x => ({
            n: P.find(p => p.id == x.id).n,
            v: x.v,
            q: x.q
        })),
        total: t.t,
        pay: st.pay,
        status: st.pay == "COD" ? "Diproses" : "Menunggu pembayaran",
        nm,
        ad,
        uid: window.BS_USER ? window.BS_USER.uid : null,
        email: window.BS_USER ? window.BS_USER.email : null
    };
    orders.unshift(o);
    sv("sk_ord", orders);
    cart = [];
    sv("sk_cart", cart);
    badge();
    vch = null;
    $("#mk").innerHTML = `<div class=empty style="padding:30px 10px"><div style="font-size:60px;color:var(--sky)">${ic("check")}</div><h2>Pesanan berhasil dibuat</h2><p>Nomor pesanan <b>${id}</b><br>Total ${fmt(t.t)} · ${st.pay}<br>Atas nama <b>${nm}</b></p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class=btn data-close=ovk data-seeord=1>Lihat Pesanan</button><button class="btn o" data-close=ovk>Lanjut belanja</button></div></div>`;
    toast("✓ Checkout berhasil! Pesanan " + id + " sedang diproses", 3500);
    $("#dr").classList.remove("on");
}

function drawOrders() {
    const active = o => o.status == "Diproses" || o.status == "Menunggu pembayaran";
    $("#mo").innerHTML = `<button class=x data-close=ovo aria-label=Tutup>${ic("close")}</button><h2>Pesanan Saya</h2>` + (orders.length ? orders.map(o => {
        const cancelled = o.status == "Dibatalkan";
        const color = cancelled ? "#d93025" : "var(--sky2)";
        const action = active(o)
            ? `<button class="btn o ord-btn" data-cancel="${o.id}">Batalkan Pesanan</button>`
            : `<button class="btn o ord-btn del" data-delord="${o.id}">Hapus Pesanan</button>`;
        return `<div class=rv><b>${o.id} <small style="font-weight:400;color:var(--mute)">${o.date}</small></b>${o.items.map(i => `${i.n} (${i.v}) ×${i.q}`).join("<br>")}<div class=tot><span>${o.pay} · <b style="display:inline;color:${color}">${o.status}</b></span><b>${fmt(o.total)}</b></div><div class="ord-act">${action}</div></div>`;
    }).join("") : "<div class=empty>Belum ada pesanan.</div>");
}

document.addEventListener("focusout", e => {
    if (["nm", "hp", "ad"].includes(e.target.id)) checkField(e.target.id, false);
});
document.addEventListener("input", e => {
    if (["nm", "hp", "ad"].includes(e.target.id) && e.target.classList.contains("bad")) checkField(e.target.id, false);
});

/* events */
document.addEventListener("click", e => {
    const t = e.target, g = a => t.closest("[" + a + "]");
    let el;
    if (el = g("data-w")) {
        e.stopPropagation();
        const id = +el.dataset.w;
        wish = wish.includes(id) ? wish.filter(x => x != id) : [...wish, id];
        sv("sk_wish", wish);
        renderGrid();
        renderFlash();
        toast(wish.includes(id) ? "Ditambah ke favorit" : "Dihapus dari favorit");
        return;
    }
    if (el = g("data-wl")) {
        const id = +el.dataset.wl;
        wish = wish.includes(id) ? wish.filter(x => x != id) : [...wish, id];
        sv("sk_wish", wish);
        drawP();
        renderGrid();
        return;
    }
    if (el = g("data-cancel")) {
        if (!confirm("Yakin ingin membatalkan pesanan " + el.dataset.cancel + "?")) return;
        const o = orders.find(x => x.id == el.dataset.cancel);
        if (o) {
            o.status = "Dibatalkan";
            sv("sk_ord", orders);
            drawOrders();
            toast("Pesanan dibatalkan");
        }
        return;
    }
    if (el = g("data-delord")) {
        if (!confirm("Hapus pesanan " + el.dataset.delord + " dari riwayat? Tindakan ini tidak bisa dibatalkan.")) return;
        orders = orders.filter(x => x.id != el.dataset.delord);
        sv("sk_ord", orders);
        drawOrders();
        toast("Pesanan dihapus");
        return;
    }
    if (g("data-seeord")) {
        $("#ovk").classList.remove("on");
        drawOrders();
        openPanel("ovo");
        return;
    }
    if (el = g("data-shop-profile")) {
        e.stopPropagation();
        openShopProfile(el.dataset.shopProfile);
        return;
    }
    if (el = g("data-shop-products")) {
        const sid = el.dataset.shopProducts;
        closeAllPanels();
        st.shop = sid; st.cat = "Semua"; st.fav = false;
        renderShops(); renderCats(); renderGrid();
        $("#catalog").scrollIntoView({ behavior: "smooth" });
        return;
    }
    if (el = g("data-close")) {
        $("#" + el.dataset.close).classList.remove("on");
        return;
    }
    if (t.classList.contains("ov")) {
        t.classList.remove("on");
        return;
    }
    if (el = g("data-v")) {
        st.vi = +el.dataset.v;
        drawP();
        return;
    }
    if (el = g("data-q")) {
        st.qty = Math.max(1, st.qty + +el.dataset.q);
        drawP();
        return;
    }
    if (el = g("data-add")) {
        addCart(+el.dataset.add);
        return;
    }
    if (el = g("data-cq")) {
        const [i, d] = el.dataset.cq.split(",");
        cart[i].q = Math.max(1, cart[i].q + +d);
        sv("sk_cart", cart);
        badge();
        drawCart();
        return;
    }
    if (el = g("data-rm")) {
        cart.splice(+el.dataset.rm, 1);
        sv("sk_cart", cart);
        badge();
        drawCart();
        return;
    }
    if (g("data-co")) {
        checkout();
        return;
    }
    if (g("data-vch")) {
        const v = $("#footer-vc").value.trim().toUpperCase();
        if (["SKY10", "ONGKIRGRATIS"].includes(v)) {
            vch = v;
            toast("Voucher dipakai");
        }
        else {
            vch = null;
            toast("Kode voucher tidak valid");
        }
        drawCo();
        return;
    }
    if (g("data-place")) {
        place();
        return;
    }
    if (el = g("data-ship")) {
        st.ship = +el.dataset.ship;
        drawCo();
        return;
    }
    if (el = g("data-pay")) {
        st.pay = el.dataset.pay;
        drawCo();
        return;
    }
    if (el = g("data-s")) {
        st.shop = el.dataset.s;
        st.fav = false;
        renderShops();
        renderGrid();
        $("#catalog").scrollIntoView();
        return;
    }
    if (el = g("data-c")) {
        st.cat = el.dataset.c;
        st.fav = false;
        renderCats();
        renderGrid();
        $("#catalog").scrollIntoView();
        return;
    }
    if (el = g("data-go")) {
        st.shop = el.dataset.go;
        st.cat = "Semua";
        renderShops();
        renderCats();
        renderGrid();
        $("#catalog").scrollIntoView();
        return;
    }
    if (el = g("data-d")) {
        si = +el.dataset.d;
        renderHero();
        return;
    }
    if (el = g("data-id")) {
        closeAllPanels();
        openP(el.dataset.id);
    }
});
$("#sf").onsubmit = e => {
    e.preventDefault();
    st.q = $("#q").value;
    renderGrid();
    $("#catalog").scrollIntoView();
};
$("#q").oninput = e => {
    st.q = e.target.value;
    renderGrid();
};
["so", "rf"].forEach(i => $("#" + i).oninput = renderGrid);
// Menu garis tiga: semua pintasan akun dan aktivitas belanja dikumpulkan di sini.
const menuDrawer = $("#menuDrawer");
function openMainMenu() {
    closeAllPanels();
    menuDrawer.classList.add("on");
    $("#menuBackdrop").classList.add("on");
    $("#menuToggle").setAttribute("aria-expanded", "true");
}
function closeMainMenu() {
    menuDrawer.classList.remove("on");
    $("#menuBackdrop").classList.remove("on");
    $("#menuToggle").setAttribute("aria-expanded", "false");
}
$("#menuToggle").onclick = openMainMenu;
$("#menuClose").onclick = closeMainMenu;
$("#menuBackdrop").onclick = closeMainMenu;
menuDrawer.addEventListener("click", e => {
    const item = e.target.closest("[data-menu-action]");
    if (!item) return;
    const action = item.dataset.menuAction;
    closeMainMenu();
    if (action === "account") $("#ba").click();
    if (action === "cart") openCart();
    if (action === "orders") $("#bo").click();
    if (action === "favorites") $("#bw").click();
    if (action === "products") $("#catalog").scrollIntoView({behavior:"smooth"});
    if (action === "shops") $("#shops").scrollIntoView({behavior:"smooth"});
    if (action === "help") document.querySelector(".ft").scrollIntoView({behavior:"smooth"});
});
$("#bc").onclick = openCart;
$("#dx").onclick = () => $("#dr").classList.remove("on");
$("#bo").onclick = () => {
    drawOrders();
    openPanel("ovo");
};
$("#bw").onclick = () => {
    st.fav = !st.fav;
    renderGrid();
    $("#catalog").scrollIntoView();
    toast(st.fav ? "Menampilkan favorit" : "Menampilkan semua");
};
document.addEventListener("keydown", e => {
    if (e.key == "Escape") closeAllPanels();
    if (e.key == "Enter" && e.target.classList.contains("pc"))
        openP(e.target.dataset.id);
});
window.BS = {
    closePanels: closeAllPanels,
    toast,
    icon: ic,
    fmt,
    esc,
    showFavorites: () => {
        st.fav = true;
        renderGrid();
        $("#catalog").scrollIntoView();
    }
};

renderHero();
renderCats();
renderShops();
renderFlash();
renderGrid();
badge();

// Theme switcher: saved locally on this browser.
(() => {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const saved = localStorage.getItem("bebasshop-theme") || "light";
    document.documentElement.dataset.theme = saved;
    const paint = () => {
        const dark = document.documentElement.dataset.theme === "dark";
        btn.innerHTML = `${dark ? "☀" : "☾"} <span class="t">${dark ? "Mode cerah" : "Mode gelap"}</span>`;
        btn.setAttribute("aria-label", dark ? "Aktifkan mode cerah" : "Aktifkan mode gelap");
    };
    paint();
    btn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        localStorage.setItem("bebasshop-theme", next);
        paint();
    });
})();
