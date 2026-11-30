const products = [
  {
    id: "6081",
    name: "4 Mảnh Brick 2x4 Màu Trắng",
    price: "20,000đ",
    img: "images/186.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3622",
    name: "5 Brick 2x3 Màu Trắng",
    price: "25,000đ",
    img: "images/271.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3022",
    name: "15 Plate 2x2 Màu Xanh Ngọc",
    price: "30,000đ",
    img: "images/272.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3022",
    name: "10 Plate 2x2 Màu Xám",
    price: "25,000đ",
    img: "images/273.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "2453",
    name: "8 Brick 1x1x5 Màu Trắng",
    price: "28,000đ",
    img: "images/274.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "2453",
    name: "5 Brick 1x1x5 Màu Xanh Ngọc",
    price: "25,000đ",
    img: "images/275.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3005",
    name: "10 Brick 1x1 Màu Vàng Sáng",
    price: "25,000đ",
    img: "images/276.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3005",
    name: "10 Brick 1x1 Màu Nâu",
    price: "25,000đ",
    img: "images/277.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3940",
    name: "1 Cái Giá Đỡ Màu Đen",
    price: "18,000đ",
    img: "images/278.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "71752",
    name: "1 Plate 2x2 Có Rãnh Xếp Màu Đen",
    price: "20,000đ",
    img: "images/279.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3262",
    name: "5 Brick 2x2 Bo tròn Top Màu Xanh Ngọc",
    price: "25,000đ",
    img: "images/280.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3710",
    name: "5 Plate 1x4 Màu Xanh Ngọc",
    price: "25,000đ",
    img: "images/281.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "40289",
    name: "1 Khung cửa 1x4x6 Màu Lavender",
    price: "25,000đ",
    img: "images/282.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "40289",
    name: "1 Bộ Khung cửa kèm kính họa tiết 1x4x6 Màu Lavender",
    price: "35,000đ",
    img: "images/283.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3176",
    name: "5 Plate 2x2 có lỗ Màu Xanh Lá Nhạt",
    price: "25,000đ",
    img: "images/284.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "79128",
    name: "1 Khung cửa sổ 1x2x2 Màu Nâu Đậm",
    price: "25,000đ",
    img: "images/285.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "79128",
    name: "3 khung cửa sổ 1x2x2 Màu Xanh Nhạt",
    price: "28,000đ",
    img: "images/286.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "1686",
    name: "2 mảnh phụ kiện Màu đen bóng",
    price: "30,000đ",
    img: "images/287.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "88293",
    name: "1 Brick 3x3x2 Màu Vàng Gold",
    price: "25,000đ",
    img: "images/288.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3004",
    name: "5 Brick 1x2 Màu Vàng Sáng",
    price: "25,000đ",
    img: "images/289.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3010",
    name: "5 Brick 1x4 Màu Vàng Sáng",
    price: "25,000đ",
    img: "images/290.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "20309",
    name: "1 Khung cửa sổ 1x4 hình Vòm Màu Trắng",
    price: "15,000đ",
    img: "images/291.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3023",
    name: "9 Plate 1x2 Màu Xanh Ngọc",
    price: "18,000đ",
    img: "images/292.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "98283",
    name: "2 Brick 1x2 chi tiết hình Tường Màu Xám",
    price: "20,000đ",
    img: "images/293.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "98283",
    name: "2 Brick 1x2 chi tiết hình Tường Màu Nâu",
    price: "20,000đ",
    img: "images/294.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "87580",
    name: "4 Plate 2x2 Màu Nâu Đậm",
    price: "24,000đ",
    img: "images/295.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "3036",
    name: "1 Plate 6x8 Màu Xanh Lá Nhạt",
    price: "20,000đ",
    img: "images/87.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "35336",
    name: "1 kính chắn gió 2x6x2 Màu Xanh Trong Suốt",
    price: "25,000đ",
    img: "images/297.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "28626",
    name: "18 hạt 1x1 có lỗ Màu Cam Trong Suốt",
    price: "35,000đ",
    img: "images/298.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "6575",
    name: "1 Mảnh Technic Màu Nâu Đậm",
    price: "25,000đ",
    img: "images/299.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
  {
    id: "4740",
    name: "3 Plate Hình Đĩa Màu Xanh Trong Suốt ",
    price: "22,000đ",
    img: "images/300.jpg",
    link: "https://shopee.vn/tuankiet_7",
  },
];
const itemsPerPage = 10;
let currentPage = 1;
const productContainer = document.getElementById("product-container");
const paginationContainer = document.getElementById("pagination");
// Hàm vẽ sản phẩm lên màn hình
function displayProducts(page) {
  if (!productContainer) return;
  productContainer.innerHTML = "";
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const currentItems = products.slice(start, end);
  currentItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("post-item");
    card.innerHTML = `
      <div class="post-thumb">
        <img src="${item.img}" alt="${item.name}" />
      </div>
      <div class="post-details">
        <h3 class="post-title">${item.name}</h3>
        <div class="post-footer">
          <p class="post-code">Mã: ${item.id} • <span class="post-price">${item.price}</span></p>
          <!-- Nút tròn dấu cộng mua hàng/sang Shopee -->
          <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn-add-circle" title="Mua trên Shopee">
            <i class="fa-solid fa-plus"></i>
          </a>
        </div>
      </div>
    `;
    productContainer.appendChild(card);
  });
}
// Hàm tạo nút chuyển trang
function renderPagination() {
  if (!paginationContainer) return;
  paginationContainer.innerHTML = "";
  const totalPages = Math.ceil(products.length / itemsPerPage);
  if (totalPages <= 1) return; //  Chỉ có 1 trang thì ẩn
  for (let i = 1; i <= totalPages; i++) {
    // Điều kiện hiển thị các trang đầu, trang cuối và trang liền kề
    if (
      i === 1 ||
      i === 2 ||
      i >= totalPages - 2 ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      const btn = document.createElement("button");
      btn.innerText = i;
      if (i === currentPage) btn.classList.add("active");
      btn.addEventListener("click", () => {
        currentPage = i;
        displayProducts(currentPage);
        renderPagination();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      paginationContainer.appendChild(btn);
    }
    // Thêm dấu ...
    else if (
      (i === 3 && currentPage > 4) ||
      (i === totalPages - 3 && currentPage < totalPages - 3)
    ) {
      const dots = document.createElement("span");
      dots.classList.add("dots");
      dots.innerText = "...";
      paginationContainer.appendChild(dots);
    }
  }
}
// Chạy hiển thị
displayProducts(currentPage);
renderPagination();
/*LOGIC GIỎ HÀNG & TÀI KHOẢN */
let cart = [];
const overlay = document.getElementById("overlay");
const cartDrawer = document.getElementById("cart-drawer");
const accountModal = document.getElementById("account-modal");
const cartBtn = document.getElementById("cart-btn");
const closeCartBtn = document.getElementById("close-cart");
const accountBtn = document.getElementById("account-btn");
const closeAccountBtn = document.getElementById("close-account");
const cartBody = document.getElementById("cart-body");
const cartCountEl = document.getElementById("cart-count");
const cartTotalPriceEl = document.getElementById("cart-total-price");
const checkoutBtn = document.getElementById("checkout-btn");
// Mở / Đóng Giỏ hàng
function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("active");
  renderCart();
}
function closeAllModals() {
  cartDrawer.classList.remove("open");
  accountModal.classList.remove("open");
  overlay.classList.remove("active");
}
cartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeAllModals);
overlay.addEventListener("click", closeAllModals);
// Mở Tài khoản
accountBtn.addEventListener("click", () => {
  accountModal.classList.add("open");
  overlay.classList.add("active");
});
closeAccountBtn.addEventListener("click", closeAllModals);
// Chuyển Tab Đăng nhập / Đăng ký
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    document
      .querySelectorAll(".auth-form")
      .forEach((f) => f.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`${btn.dataset.tab}-form`).classList.add("active");
  });
});
// Chuyển chuỗi "25,000đ" thành số 25000 để tính tổng
function parsePrice(priceStr) {
  return parseInt(priceStr.replace(/[^\d]/g, ""), 10) || 0;
}
function formatPrice(num) {
  return num.toLocaleString("vi-VN") + "đ";
}
// Thêm sản phẩm vào giỏ theo vị trí trong mảng products
function addToCart(productIndex) {
  const item = products[productIndex];
  const existing = cart.find((c) => c.index === productIndex);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ index: productIndex, ...item, qty: 1 });
  }
  renderCart();
}
function updateQty(index, delta) {
  const target = cart.find((c) => c.index === index);
  if (!target) return;
  target.qty += delta;
  if (target.qty <= 0) {
    cart = cart.filter((c) => c.index !== index);
  }
  renderCart();
}
// Vẽ giao diện bên trong Giỏ hàng
function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalMoney = cart.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.qty,
    0,
  );
  cartCountEl.innerText = totalQty;
  cartTotalPriceEl.innerText = formatPrice(totalMoney);
  checkoutBtn.disabled = cart.length === 0;
  // Nếu giỏ trống -> Hiển thị gợi ý 4 mảnh LEGO đầu tiên giống hệt ảnh mẫu
  if (cart.length === 0) {
    const suggestions = products.slice(0, 4);
    cartBody.innerHTML = `
      <p class="empty-cart-title">Bắt đầu bộ sưu tập của bạn</p>
      <div class="suggest-grid">
        ${suggestions
          .map(
            (item, idx) => `
          <div class="suggest-card">
            <div class="suggest-thumb">
              <img src="${item.img}" alt="${item.name}" />
            </div>
            <h4 class="suggest-name" title="${item.name}">${item.name}</h4>
            <p class="suggest-price">Từ ${item.price}</p>
            <button class="btn-suggest-add" onclick="addToCart(${idx})">+ Thêm</button>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
    return;
  }
  // Nếu đã có sản phẩm trong giỏ
  cartBody.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" class="cart-item-img" />
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">${item.price} (Mã: ${item.id})</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.index}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.index}, 1)">+</button>
          <button class="remove-item" onclick="updateQty(${item.index}, -999)">Xóa</button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}
// Xử lý khi bấm nút Thanh toán
checkoutBtn.addEventListener("click", () => {
  alert(
    "Cảm ơn bạn đã chọn mảnh tại KietStoree! Hệ thống đang chuyển hướng sang gian hàng Shopee để hoàn tất đơn hàng vì đây là bản thử nghiệm.",
  );
  window.open("https://shopee.vn/tuankiet_7", "_blank");
});
// Khởi tạo trạng thái giỏ hàng ban đầu
renderCart();
