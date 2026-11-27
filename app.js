const cars = [
    {
        id: "3-series",
        name: "BMW 330i M Sport",
        category: "Sedan",
        price: 485000000,
        oldPrice: 512000000,
        rating: 4.9,
        year: 2024,
        power: "258 ot kuchi",
        engine: "2.0L turbo",
        speed: "250 km/soat",
        info: "Sport sedan: aniq boshqaruv, premium salon va zamonaviy yordam tizimlari.",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "5-series",
        name: "BMW 530i xDrive",
        category: "Sedan",
        price: 675000000,
        oldPrice: 699000000,
        rating: 4.8,
        year: 2024,
        power: "252 ot kuchi",
        engine: "2.0L turbo",
        speed: "250 km/soat",
        info: "Biznes-klass sedan. Uzoq yo‘l uchun qulaylik va BMW Driving Experience.",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "7-series",
        name: "BMW 740i",
        category: "Sedan",
        price: 1280000000,
        oldPrice: 1350000000,
        rating: 4.9,
        year: 2025,
        power: "380 ot kuchi",
        engine: "3.0L twin-turbo",
        speed: "250 km/soat",
        info: "Flagman sedan: massage o‘rindiqlar, panarama tom va Executive Lounge.",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "x3",
        name: "BMW X3 xDrive30i",
        category: "SUV",
        price: 615000000,
        oldPrice: 640000000,
        rating: 4.7,
        year: 2024,
        power: "245 ot kuchi",
        engine: "2.0L turbo",
        speed: "240 km/soat",
        info: "Oila uchun qulay krossover. Yuqori holat va xDrive to‘liq yuritma.",
        image: "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "x5",
        name: "BMW X5 xDrive40i",
        category: "SUV",
        price: 980000000,
        oldPrice: 1040000000,
        rating: 4.9,
        year: 2025,
        power: "381 ot kuchi",
        engine: "3.0L turbo",
        speed: "250 km/soat",
        info: "Premium SUV. Keng salon, off-road rejimlari va kuchli dinamika.",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "x7",
        name: "BMW X7 M60i",
        category: "SUV",
        price: 1650000000,
        oldPrice: 1720000000,
        rating: 4.8,
        year: 2025,
        power: "530 ot kuchi",
        engine: "4.4L V8",
        speed: "250 km/soat",
        info: "7 o‘rinli flagman. V8 ovoz, spa-salon va katta bagaj.",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "m4",
        name: "BMW M4 Competition",
        category: "Coupe",
        price: 1180000000,
        oldPrice: 1250000000,
        rating: 5.0,
        year: 2024,
        power: "510 ot kuchi",
        engine: "3.0L twin-turbo",
        speed: "290 km/soat",
        info: "Trek va shahar uchun M Performance. 3.9 soniyada 100 km/soat.",
        image: "https://images.unsplash.com/photo-1617531653520-bd466cc62757?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "z4",
        name: "BMW Z4 sDrive20i",
        category: "Coupe",
        price: 545000000,
        oldPrice: 570000000,
        rating: 4.6,
        year: 2024,
        power: "197 ot kuchi",
        engine: "2.0L turbo",
        speed: "240 km/soat",
        info: "Ochiq osmon ostida haydash. Yengil kuzov va sport suspenziya.",
        image: "https://images.unsplash.com/photo-1614162692292-da4271b41dec?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "i4",
        name: "BMW i4 eDrive40",
        category: "Elektro",
        price: 720000000,
        oldPrice: 755000000,
        rating: 4.7,
        year: 2025,
        power: "340 ot kuchi",
        engine: "Elektr motor",
        speed: "190 km/soat",
        info: "Elektr gran coupe. Zaryadsiz ~590 km, tez quvvatlash va jim yurish.",
        image: "https://images.unsplash.com/photo-1617886322207-6f154fb4555e?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "ix",
        name: "BMW iX xDrive50",
        category: "Elektro",
        price: 1120000000,
        oldPrice: 1190000000,
        rating: 4.8,
        year: 2025,
        power: "523 ot kuchi",
        engine: "Ikki elektr motor",
        speed: "200 km/soat",
        info: "Kelajak SUV. Katta sensorli panel, panoramic sky lounge va 600+ km zaxira.",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "m5",
        name: "BMW M5 CS",
        category: "M Performance",
        price: 1980000000,
        oldPrice: 2100000000,
        rating: 5.0,
        year: 2024,
        power: "635 ot kuchi",
        engine: "4.4L V8 twin-turbo",
        speed: "305 km/soat",
        info: "Eng kuchli M sedanlardan biri. Carbon detallar va trek sozlamalari.",
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "xm",
        name: "BMW XM Label Red",
        category: "M Performance",
        price: 2150000000,
        oldPrice: 2280000000,
        rating: 4.7,
        year: 2025,
        power: "748 ot kuchi",
        engine: "Plug-in hybrid V8",
        speed: "270 km/soat",
        info: "M bo‘linmasining flagman krossoveri. Gibrid quvvat va eksklyuziv dizayn.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
    }
];

const money = (n) => n.toLocaleString("uz-UZ") + " so‘m";
const monthPay = (n) => money(Math.round(n / 24)) + "/oy";

const state = {
    category: "Barchasi",
    query: "",
    cart: [],
    fav: new Set(),
    drawer: "cart"
};

const grid = document.getElementById("grid");
const cats = document.getElementById("cats");
const resultInfo = document.getElementById("resultInfo");
const cartCount = document.getElementById("cartCount");
const favCount = document.getElementById("favCount");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBody = document.getElementById("drawerBody");
const drawerFoot = document.getElementById("drawerFoot");
const drawerTitle = document.getElementById("drawerTitle");
const modal = document.getElementById("modal");
const modalPanel = document.getElementById("modalPanel");

const categories = ["Barchasi", ...new Set(cars.map((c) => c.category))];

function filtered() {
    return cars.filter((car) => {
        const byCat = state.category === "Barchasi" || car.category === state.category;
        const q = state.query.trim().toLowerCase();
        const byQ = !q || `${car.name} ${car.info} ${car.category}`.toLowerCase().includes(q);
        return byCat && byQ;
    });
}

function renderCats() {
    cats.innerHTML = categories.map((c) =>
        `<button class="chip ${c === state.category ? "active" : ""}" data-cat="${c}">${c}</button>`
    ).join("");
}

function renderGrid() {
    const list = filtered();
    resultInfo.textContent = `${list.length} ta model`;
    if (!list.length) {
        grid.innerHTML = `<p class="empty">Hech narsa topilmadi</p>`;
        return;
    }
    grid.innerHTML = list.map((car) => `
        <article class="card">
            <div class="card__img">
                <img src="${car.image}" alt="${car.name}">
                <button class="like" data-fav="${car.id}">${state.fav.has(car.id) ? "♥" : "♡"}</button>
            </div>
            <div class="card__body">
                <div class="install">${monthPay(car.price)}</div>
                <div class="price">${money(car.price)}</div>
                <div class="old">${money(car.oldPrice)}</div>
                <h3 class="title" data-open="${car.id}">${car.name}</h3>
                <p class="meta">★ ${car.rating} · ${car.year} · ${car.category}</p>
                <div class="card__row">
                    <span class="meta">${car.power}</span>
                    <button class="add" data-add="${car.id}">+</button>
                </div>
            </div>
        </article>
    `).join("");
}

function counts() {
    cartCount.textContent = state.cart.reduce((s, i) => s + i.qty, 0);
    favCount.textContent = state.fav.size;
}

function addToCart(id) {
    const found = state.cart.find((i) => i.id === id);
    if (found) found.qty += 1;
    else state.cart.push({ id, qty: 1 });
    counts();
}

function openDrawer(type) {
    state.drawer = type;
    drawerTitle.textContent = type === "fav" ? "Sevimlilar" : "Savat";
    renderDrawer();
    cartDrawer.hidden = false;
}

function renderDrawer() {
    if (state.drawer === "fav") {
        const items = cars.filter((c) => state.fav.has(c.id));
        drawerBody.innerHTML = items.length
            ? items.map((c) => lineHtml(c, 1, false)).join("")
            : `<p class="empty">Sevimlilar bo‘sh</p>`;
        drawerFoot.innerHTML = "";
        return;
    }
    if (!state.cart.length) {
        drawerBody.innerHTML = `<p class="empty">Savat bo‘sh</p>`;
        drawerFoot.innerHTML = "";
        return;
    }
    const rows = state.cart.map((item) => {
        const car = cars.find((c) => c.id === item.id);
        return lineHtml(car, item.qty, true);
    }).join("");
    const total = state.cart.reduce((s, i) => s + cars.find((c) => c.id === i.id).price * i.qty, 0);
    drawerBody.innerHTML = rows;
    drawerFoot.innerHTML = `<div style="width:100%"><p style="margin-bottom:10px;font-weight:800">Jami: ${money(total)}</p><button class="checkout" id="checkout">Rasmiylashtirish</button></div>`;
}

function lineHtml(car, qty, withQty) {
    return `
        <div class="line">
            <img src="${car.image}" alt="${car.name}">
            <div>
                <strong>${car.name}</strong>
                <p class="meta">${money(car.price)}${withQty ? " × " + qty : ""}</p>
            </div>
            ${withQty ? `<button data-remove="${car.id}" class="modal__close">✕</button>` : `<button class="add" data-add="${car.id}">+</button>`}
        </div>
    `;
}

function openProduct(id) {
    const car = cars.find((c) => c.id === id);
    modalPanel.innerHTML = `
        <div class="product">
            <img src="${car.image}" alt="${car.name}">
            <div class="product__info">
                <button class="modal__close" id="closeModal">✕</button>
                <p class="meta">${car.category} · ${car.year}</p>
                <h2>${car.name}</h2>
                <p>${car.info}</p>
                <div class="specs">
                    <div class="spec"><span>Narxi</span><b>${money(car.price)}</b></div>
                    <div class="spec"><span>Eski narx</span><b>${money(car.oldPrice)}</b></div>
                    <div class="spec"><span>Muddatli to‘lov</span><b>${monthPay(car.price)}</b></div>
                    <div class="spec"><span>Dvigatel</span><b>${car.engine}</b></div>
                    <div class="spec"><span>Quvvat</span><b>${car.power}</b></div>
                    <div class="spec"><span>Maks. tezlik</span><b>${car.speed}</b></div>
                    <div class="spec"><span>Reyting</span><b>★ ${car.rating}</b></div>
                </div>
                <button class="buy" data-add="${car.id}">Savatga qo‘shish</button>
            </div>
        </div>
    `;
    modal.hidden = false;
}

document.addEventListener("click", (e) => {
    const cat = e.target.closest("[data-cat]");
    if (cat) {
        state.category = cat.dataset.cat;
        renderCats();
        renderGrid();
    }
    const add = e.target.closest("[data-add]");
    if (add) addToCart(add.dataset.add);
    const fav = e.target.closest("[data-fav]");
    if (fav) {
        if (state.fav.has(fav.dataset.fav)) state.fav.delete(fav.dataset.fav);
        else state.fav.add(fav.dataset.fav);
        counts();
        renderGrid();
        if (!cartDrawer.hidden && state.drawer === "fav") renderDrawer();
    }
    const open = e.target.closest("[data-open]");
    if (open) openProduct(open.dataset.open);
    const remove = e.target.closest("[data-remove]");
    if (remove) {
        state.cart = state.cart.filter((i) => i.id !== remove.dataset.remove);
        counts();
        renderDrawer();
    }
    if (e.target.id === "checkout") {
        alert("Buyurtma qabul qilindi! (namuna)");
        state.cart = [];
        counts();
        cartDrawer.hidden = true;
    }
});

document.getElementById("catalogBtn").onclick = () => {
    state.category = "Barchasi";
    renderCats();
    renderGrid();
    document.getElementById("catalog").scrollIntoView();
};
document.getElementById("logoutBtn").onclick = () => {
    localStorage.removeItem("bmw_market_user");
    location.replace("./login.html");
};
document.getElementById("cartBtn").onclick = () => openDrawer("cart");
document.getElementById("favBtn").onclick = () => openDrawer("fav");
document.getElementById("closeDrawer").onclick = () => { cartDrawer.hidden = true; };
cartDrawer.addEventListener("click", (e) => { if (e.target === cartDrawer) cartDrawer.hidden = true; });
modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.id === "closeModal") modal.hidden = true;
});
document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.query = document.getElementById("searchInput").value;
    renderGrid();
    document.getElementById("catalog").scrollIntoView();
});
document.getElementById("searchInput").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderGrid();
});

renderCats();
renderGrid();
counts();
