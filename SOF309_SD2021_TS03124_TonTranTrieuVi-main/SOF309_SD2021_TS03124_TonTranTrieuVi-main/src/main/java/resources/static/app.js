const products = [
  {
    id: 1,
    brand: "NIKE",
    name: "Mercurial Vapor 17 Pro TF",
    price: 2890000,
    oldPrice: 3290000,
    category: "tf",
    sole: "TF",
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=700&q=85",
    desc: "Thiết kế nhẹ, hướng đến cảm giác tốc độ và những pha bứt tốc trên sân cỏ nhân tạo.",
  },
  {
    id: 2,
    brand: "ADIDAS",
    name: "Predator League TF",
    price: 2190000,
    oldPrice: 2590000,
    category: "tf",
    sole: "TF",
    tag: "HOT",
    image:
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=700&q=85",
    desc: "Kiểm soát bóng và sự ổn định cho những trận đấu giàu nhịp độ.",
  },
  {
    id: 3,
    brand: "MIZUNO",
    name: "Morelia Neo Pro AS",
    price: 2690000,
    oldPrice: 0,
    category: "tf",
    sole: "TF",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&q=85",
    desc: "Phong cách cổ điển, chất liệu mềm và cảm giác chạm bóng tự nhiên.",
  },
  {
    id: 4,
    brand: "PUMA",
    name: "Future Match TT",
    price: 1890000,
    oldPrice: 2190000,
    category: "tf",
    sole: "TF",
    tag: "SALE",
    image:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=700&q=85",
    desc: "Thiết kế linh hoạt dành cho người chơi yêu thích sự sáng tạo.",
  },
  {
    id: 5,
    brand: "KAMITO",
    name: "Velocity Pro TF",
    price: 1390000,
    oldPrice: 1590000,
    category: "tf",
    sole: "TF",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=85",
    desc: "Lựa chọn cân bằng giữa độ bám sân, sự thoải mái và hiệu năng.",
  },
  {
    id: 6,
    brand: "NIKE",
    name: "Gato Indoor",
    price: 2490000,
    oldPrice: 0,
    category: "ic",
    sole: "IC",
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",
    desc: "Đế indoor phù hợp sân futsal và bề mặt phẳng trong nhà.",
  },
  {
    id: 7,
    brand: "JOMA",
    name: "Top Flex Rebound IN",
    price: 2290000,
    oldPrice: 2590000,
    category: "ic",
    sole: "IC",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1495555961986-6d4a1a5a8f4?auto=format&fit=crop&w=700&q=85",
    desc: "Form giày linh hoạt, hỗ trợ cảm giác bóng khi chơi futsal.",
  },
  {
    id: 8,
    brand: "ZOCKER",
    name: "Street Master IC",
    price: 1190000,
    oldPrice: 1390000,
    category: "ic",
    sole: "IC",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=700&q=85",
    desc: "Mẫu giày indoor dễ phối, phù hợp luyện tập và thi đấu phong trào.",
  },
  {
    id: 9,
    brand: "CLDB",
    name: "Football Socks Pro",
    price: 159000,
    oldPrice: 0,
    category: "accessory",
    sole: "PHỤ KIỆN",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1586350977771-b3b0f4f9a7c7?auto=format&fit=crop&w=700&q=85",
    desc: "Tất bóng đá hỗ trợ sự thoải mái trong quá trình vận động.",
  },
  {
    id: 10,
    brand: "CLDB",
    name: "Performance Insole",
    price: 249000,
    oldPrice: 0,
    category: "accessory",
    sole: "PHỤ KIỆN",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=700&q=85",
    desc: "Lót giày thay thế, thiết kế cho nhu cầu sử dụng hằng ngày.",
  },
  {
    id: 11,
    brand: "ADIDAS",
    name: "F50 League TF",
    price: 1990000,
    oldPrice: 2290000,
    category: "tf",
    sole: "TF",
    tag: "SALE",
    image:
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=700&q=85",
    desc: "Giày thiên về tốc độ, dành cho những pha di chuyển nhanh.",
  },
  {
    id: 12,
    brand: "ASICS",
    name: "Calcetto WD Indoor",
    price: 1790000,
    oldPrice: 0,
    category: "ic",
    sole: "IC",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",
    desc: "Cảm giác ổn định và linh hoạt cho mặt sân indoor.",
  },
];
const fmt = (n) => n.toLocaleString("vi-VN") + "đ";
let activeFilter = "all",
  cart = JSON.parse(localStorage.getItem("cldb_cart") || "[]"),
  selectedProduct = null,
  selectedSize = 40;
const grid = document.getElementById("productGrid"),
  count = document.getElementById("cartCount"),
  drawer = document.getElementById("cartDrawer"),
  overlay = document.getElementById("overlay"),
  modal = document.getElementById("modal"),
  modalContent = document.getElementById("modalContent"),
  toast = document.getElementById("toast");
function renderProducts() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const list = products.filter(
    (p) =>
      (activeFilter === "all" || p.category === activeFilter) &&
      `${p.name} ${p.brand} ${p.sole}`.toLowerCase().includes(q),
  );
  grid.innerHTML = list
    .map(
      (p) =>
        `<article class="product-card" data-id="${p.id}"><div class="product-image"><img loading="lazy" src="${p.image}" alt="${p.name}"/><span class="product-tag ${p.tag ? "" : "hidden"}">${p.tag}</span><button class="quick-add" data-add="${p.id}">+ THÊM NHANH</button></div><div class="product-info"><div class="product-brand">${p.brand}</div><div class="product-name">${p.name}</div><div class="product-meta"><div><span class="product-price">${fmt(p.price)}</span>${p.oldPrice ? `<span class="old-price">${fmt(p.oldPrice)}</span>` : ""}</div><span class="product-sole">${p.sole}</span></div></div></article>`,
    )
    .join("");
  document.getElementById("emptyState").classList.toggle("hidden", list.length > 0);
  grid.querySelectorAll(".product-card").forEach((el) =>
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-add]")) {
        e.stopPropagation();
        addCart(Number(e.target.closest("[data-add]").dataset.add), 40);
        return;
      }
      openDetail(Number(el.dataset.id));
    }),
  );
}
function saveCart() {
  localStorage.setItem("cldb_cart", JSON.stringify(cart));
  renderCart();
}
function addCart(id, size) {
  const p = products.find((x) => x.id === id);
  let item = cart.find((x) => x.id === id && x.size === size);
  if (item) item.qty++;
  else cart.push({ id, size, qty: 1 });
  saveCart();
  showToast("Đã thêm sản phẩm vào giỏ!");
}
function renderCart() {
  count.textContent = cart.reduce((s, x) => s + x.qty, 0);
  const wrap = document.getElementById("cartItems");
  if (!cart.length) {
    wrap.innerHTML =
      '<div class="empty-state">Giỏ hàng đang trống.<br>Hãy chọn sản phẩm bạn yêu thích.</div>';
    document.getElementById("cartTotal").textContent = "0đ";
    return;
  }
  wrap.innerHTML = cart
    .map((it) => {
      const p = products.find((x) => x.id === it.id);
      return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>Size ${it.size} · ${fmt(p.price)}</p><div class="qty-control"><button data-minus="${it.id}" data-size="${it.size}">−</button><span>${it.qty}</span><button data-plus="${it.id}" data-size="${it.size}">+</button></div></div><button class="remove-item" data-remove="${it.id}" data-size="${it.size}">Xóa</button></div>`;
    })
    .join("");
  const total = cart.reduce((s, it) => s + products.find((p) => p.id === it.id).price * it.qty, 0);
  document.getElementById("cartTotal").textContent = fmt(total);
  wrap.querySelectorAll("[data-plus]").forEach(
    (b) =>
      (b.onclick = () => {
        cart.find((x) => x.id == b.dataset.plus && x.size == b.dataset.size).qty++;
        saveCart();
      }),
  );
  wrap.querySelectorAll("[data-minus]").forEach(
    (b) =>
      (b.onclick = () => {
        let it = cart.find((x) => x.id == b.dataset.minus && x.size == b.dataset.size);
        it.qty--;
        if (it.qty <= 0) cart = cart.filter((x) => x !== it);
        saveCart();
      }),
  );
  wrap.querySelectorAll("[data-remove]").forEach(
    (b) =>
      (b.onclick = () => {
        cart = cart.filter((x) => !(x.id == b.dataset.remove && x.size == b.dataset.size));
        saveCart();
      }),
  );
}
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove("show"), 2300);
}
function openCart() {
  drawer.classList.add("open");
  overlay.classList.remove("hidden");
  renderCart();
}
function closeCart() {
  drawer.classList.remove("open");
  overlay.classList.add("hidden");
}
function openModal(html) {
  modalContent.innerHTML = html;
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
}
function closeModal() {
  modal.classList.add("hidden");
  if (!drawer.classList.contains("open")) overlay.classList.add("hidden");
}
function openDetail(id) {
  selectedProduct = products.find((p) => p.id === id);
  selectedSize = 40;
  openModal(
    `<div class="detail-layout"><img src="${selectedProduct.image}" alt="${selectedProduct.name}"><div><div class="product-brand">${selectedProduct.brand}</div><h2 class="detail-title">${selectedProduct.name}</h2><div class="detail-price">${fmt(selectedProduct.price)}</div><p class="product-detail-desc">${selectedProduct.desc}</p><div class="form-group"><label>CHỌN SIZE</label><div class="size-picker">${[38, 39, 40, 41, 42, 43, 44].map((s) => `<button class="size-btn ${s === selectedSize ? "selected" : ""}" data-size-choice="${s}">${s}</button>`).join("")}</div></div><button class="primary-btn detail-add" id="detailAdd">THÊM VÀO GIỎ ↗</button></div></div>`,
  );
  modalContent.querySelectorAll("[data-size-choice]").forEach(
    (b) =>
      (b.onclick = () => {
        selectedSize = Number(b.dataset.sizeChoice);
        modalContent
          .querySelectorAll("[data-size-choice]")
          .forEach((x) => x.classList.toggle("selected", x === b));
      }),
  );
  document.getElementById("detailAdd").onclick = () => {
    addCart(id, selectedSize);
    closeModal();
    openCart();
  };
}
function accountModal(mode = "login") {
  const isLogin = mode === "login";
  openModal(
    `<h2>${isLogin ? "ĐĂNG NHẬP" : "TẠO TÀI KHOẢN"}</h2><p class="modal-sub">${isLogin ? "Đăng nhập để tiếp tục mua sắm." : "Tạo tài khoản demo của bạn."}</p><form id="accountForm"><div class="form-group"><label>Email</label><input id="email" type="email" placeholder="name@example.com" required></div><div class="form-group"><label>Mật khẩu</label><input id="password" type="password" placeholder="Nhập mật khẩu" minlength="6" required></div>${isLogin ? "" : '<div class="form-group"><label>Nhập lại mật khẩu</label><input id="confirmPassword" type="password" placeholder="Nhập lại mật khẩu" minlength="6" required></div>'}<div class="form-error" id="formError"></div><button class="primary-btn full" type="submit">${isLogin ? "ĐĂNG NHẬP" : "ĐĂNG KÝ"}</button></form><p class="form-switch">${isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"} <a id="switchAccount">${isLogin ? "Đăng ký" : "Đăng nhập"}</a></p>`,
  );
  document.getElementById("switchAccount").onclick = () =>
    accountModal(isLogin ? "register" : "login");
  document.getElementById("accountForm").onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim(),
      pw = document.getElementById("password").value;
    const users = JSON.parse(localStorage.getItem("cldb_users") || "[]");
    if (!isLogin) {
      if (pw !== document.getElementById("confirmPassword").value) {
        document.getElementById("formError").textContent = "Mật khẩu nhập lại chưa khớp.";
        return;
      }
      if (users.some((u) => u.email === email)) {
        document.getElementById("formError").textContent = "Email này đã được đăng ký.";
        return;
      }
      users.push({ email, password: pw });
      localStorage.setItem("cldb_users", JSON.stringify(users));
      localStorage.setItem("cldb_user", email);
      closeModal();
      showToast("Đăng ký thành công!");
    } else {
      if (!users.some((u) => u.email === email && u.password === pw)) {
        document.getElementById("formError").textContent = "Email hoặc mật khẩu không đúng.";
        return;
      }
      localStorage.setItem("cldb_user", email);
      closeModal();
      showToast("Đăng nhập thành công!");
    }
  };
}
function checkout() {
  if (!cart.length) {
    showToast("Giỏ hàng đang trống.");
    return;
  }
  const total = cart.reduce((s, it) => s + products.find((p) => p.id === it.id).price * it.qty, 0);
  openModal(
    `<h2>THÔNG TIN ĐẶT HÀNG</h2><p class="modal-sub">Đây là bước đặt hàng mô phỏng — không thu tiền thật.</p><form id="checkoutForm"><div class="form-group"><label>Họ và tên</label><input id="buyerName" placeholder="Nguyễn Văn A" required></div><div class="form-group"><label>Số điện thoại</label><input id="buyerPhone" inputmode="tel" placeholder="09xxxxxxxx" pattern="[0-9]{10}" required></div><div class="form-group"><label>Địa chỉ nhận hàng</label><textarea id="buyerAddress" rows="3" placeholder="Số nhà, đường, phường/xã, tỉnh/thành" required></textarea></div><div class="subtotal"><span>Tổng đơn</span><b>${fmt(total)}</b></div><div class="form-error" id="checkoutError"></div><button class="primary-btn full" style="margin-top:18px" type="submit">XÁC NHẬN ĐẶT HÀNG</button></form>`,
  );
  document.getElementById("checkoutForm").onsubmit = (e) => {
    e.preventDefault();
    if (!/^0\d{9}$/.test(document.getElementById("buyerPhone").value)) {
      document.getElementById("checkoutError").textContent =
        "Số điện thoại cần có 10 chữ số và bắt đầu bằng 0.";
      return;
    }
    const orders = JSON.parse(localStorage.getItem("cldb_orders") || "[]");
    orders.push({
      name: document.getElementById("buyerName").value,
      phone: document.getElementById("buyerPhone").value,
      address: document.getElementById("buyerAddress").value,
      items: cart,
      total,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("cldb_orders", JSON.stringify(orders));
    cart = [];
    saveCart();
    closeModal();
    closeCart();
    showToast("Đặt hàng demo thành công!");
  };
}
document.getElementById("filters").onclick = (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  activeFilter = b.dataset.filter;
  document.querySelectorAll(".filter").forEach((x) => x.classList.toggle("active", x === b));
  renderProducts();
};
document.getElementById("searchInput").addEventListener("input", renderProducts);
document.getElementById("cartBtn").onclick = openCart;
document.getElementById("closeCart").onclick = closeCart;
document.getElementById("accountBtn").onclick = () => accountModal("login");
document.getElementById("checkoutBtn").onclick = checkout;
document.getElementById("closeModal").onclick = closeModal;
overlay.onclick = () => {
  closeModal();
  closeCart();
};
document.getElementById("menuBtn").onclick = () =>
  document.querySelector(".nav").classList.toggle("show");
renderProducts();
renderCart();
