
// عناصر المشروع
const productsContainer = document.getElementById("productsContainer");
const products = Array.from(document.querySelectorAll(".product-card"));

const categoryButtons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("searchInput");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const sortSelect = document.getElementById("sortSelect");

const productsCount = document.getElementById("productsCount");
const noProducts = document.getElementById("noProducts");

// عناصر نافذة التفاصيل
const detailsOverlay = document.getElementById("detailsOverlay");
const closeDetails = document.getElementById("closeDetails");

const detailsImage = document.getElementById("detailsImage");
const detailsName = document.getElementById("detailsName");
const detailsCategory = document.getElementById("detailsCategory");
const detailsRating = document.getElementById("detailsRating");
const detailsSpecs = document.getElementById("detailsSpecs");

const detailsPrice = document.getElementById("detailsPrice");
const detailsShipping = document.getElementById("detailsShipping");
const detailsTotal = document.getElementById("detailsTotal");

const detailsCartBtn = document.getElementById("detailsCartBtn");

let selectedCategory = "all";
let selectedProduct = null;

// قراءة بيانات المنتج من HTML
function getProductData(product) {
    return {
        name: product.dataset.name,
        price: Number(product.dataset.price),
        rating: product.dataset.rat,
        reviews: product.dataset.reveiws,
        category: product.dataset.categorye,
        image: product.dataset.image,
        shipping: Number(product.dataset.shipping),
        specs: product.dataset.specs
    };
}

// فلترة المنتجات
function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    const maxPrice = Number(priceRange.value);

    let visibleProducts = products.filter(product => {
        const data = getProductData(product);

        const matchesCategory =
            selectedCategory === "all" ||
            data.category === selectedCategory;

        const matchesSearch =
            data.name.toLowerCase().includes(searchText);

        const matchesPrice =
            data.price <= maxPrice;

        return matchesCategory && matchesSearch && matchesPrice;
    });

    // ترتيب المنتجات
    if (sortSelect.value === "low") {
        visibleProducts.sort((a, b) =>
            getProductData(a).price - getProductData(b).price
        );
    }

    if (sortSelect.value === "high") {
        visibleProducts.sort((a, b) =>
            getProductData(b).price - getProductData(a).price
        );
    }

    if (sortSelect.value === "rating") {
        visibleProducts.sort((a, b) =>
            Number(getProductData(b).rating) -
            Number(getProductData(a).rating)
        );
    }

    // إخفاء كل المنتجات أولاً
    products.forEach(product => {
        product.style.display = "none";
    });

    // عرض المنتجات المطابقة
    visibleProducts.forEach(product => {
        product.style.display = "flex";
        productsContainer.appendChild(product);
    });

    productsCount.textContent =
        `Showing ${visibleProducts.length} products`;

    noProducts.style.display =
        visibleProducts.length === 0 ? "block" : "none";
}

// الضغط على Category
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();
    });
});

// البحث
searchInput.addEventListener("input", filterProducts);

// تحديد السعر
priceRange.addEventListener("input", () => {
    priceValue.textContent = `$${priceRange.value}`;
    filterProducts();
});

// الترتيب
sortSelect.addEventListener("change", filterProducts);

// فتح تفاصيل المنتج
function openProductDetails(product) {
    const data = getProductData(product);

    selectedProduct = product;

    detailsImage.src = data.image;
    detailsImage.alt = data.name;

    detailsName.textContent = data.name;
    detailsCategory.textContent = data.category;
    detailsRating.textContent =
        `★ ${data.rating} (${data.reviews} reviews)`;

    detailsSpecs.textContent = data.specs;

    detailsPrice.textContent = `$${data.price}`;
    detailsShipping.textContent = `$${data.shipping}`;
    detailsTotal.textContent =
        `$${data.price + data.shipping}`;

    detailsOverlay.classList.add("show");

    document.body.style.overflow = "hidden";
}

// الضغط على صورة المنتج
productsContainer.addEventListener("click", event => {
    const image = event.target.closest(".product-image");

    if (image) {
        const product = image.closest(".product-card");
        openProductDetails(product);
    }
});

// الضغط على زر View
productsContainer.addEventListener("click", event => {
    const viewButton = event.target.closest(".view-btn");

    if (viewButton) {
        const product = viewButton.closest(".product-card");
        openProductDetails(product);
    }
});

// إغلاق نافذة التفاصيل
function closeProductDetails() {
    detailsOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

closeDetails.addEventListener("click", closeProductDetails);

// الإغلاق عند الضغط خارج النافذة
detailsOverlay.addEventListener("click", event => {
    if (event.target === detailsOverlay) {
        closeProductDetails();
    }
});

// الإغلاق بزر Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeProductDetails();
    }
});

// إضافة المنتج إلى السلة
function addToCart(button) {
    const originalText = button.textContent;

    button.textContent = "Added ✓";
    button.classList.add("added");

    button.disabled = true;

    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove("added");
        button.disabled = false;
    }, 1500);
}

// أزرار Add to Cart الموجودة في الكروت
productsContainer.addEventListener("click", event => {
    const cartButton = event.target.closest(".cart-btn");

    if (cartButton) {
        addToCart(cartButton);
    }
});

// زر إضافة المنتج من نافذة التفاصيل
detailsCartBtn.addEventListener("click", () => {
    if (!selectedProduct) return;

    addToCart(detailsCartBtn);
});

// تشغيل الفلترة عند فتح الموقع
filterProducts();
