
// ================================
// SELECT ELEMENTS
// ================================

const productsContainer = document.getElementById("productsContainer");

const products = Array.from(
    document.querySelectorAll(".product-card")
);

const categoryButtons = document.querySelectorAll(".category-btn");

const searchInput = document.getElementById("searchInput");

const priceInput = document.getElementById("priceInput");

const priceRange = document.getElementById("priceRange");

const priceValue = document.getElementById("priceValue");

const sortSelect = document.getElementById("sortSelect");

const productsCount = document.getElementById("productsCount");

const noProducts = document.getElementById("noProducts");


// ================================
// FILTER VARIABLES
// ================================

let selectedCategory = "all";


// ================================
// GET DATA FROM HTML
// ================================

function getProductData(product) {

    return {

        name: product.dataset.name,

        rat: Number(product.dataset.rat),

        image: product.dataset.image,

        price: Number(product.dataset.price),

        category: product.dataset.categorye,

        reviews: Number(product.dataset.reveiws)

    };

}


// ================================
// MAIN FILTER FUNCTION
// ================================

function filterProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    const maxPrice = priceInput.value === ""
        ? Infinity
        : Number(priceInput.value);

    let filteredProducts = products.filter(product => {

        const data = getProductData(product);

        // Category Filter
        const matchCategory =
            selectedCategory === "all" ||
            data.category === selectedCategory;

        // Search Filter
        const matchSearch =
            data.name.toLowerCase().includes(searchText);

        // Price Filter
        const matchPrice =
            data.price <= maxPrice;

        return matchCategory && matchSearch && matchPrice;

    });


    // ================================
    // SORT PRODUCTS
    // ================================

    if (sortSelect.value === "low") {

        filteredProducts.sort((a, b) => {

            return getProductData(a).price -
                   getProductData(b).price;

        });

    }

    else if (sortSelect.value === "high") {

        filteredProducts.sort((a, b) => {

            return getProductData(b).price -
                   getProductData(a).price;

        });

    }

    else if (sortSelect.value === "rating") {

        filteredProducts.sort((a, b) => {

            return getProductData(b).rat -
                   getProductData(a).rat;

        });

    }


    // ================================
    // HIDE ALL PRODUCTS
    // ================================

    products.forEach(product => {

        product.style.display = "none";

    });


    // ================================
    // SHOW FILTERED PRODUCTS
    // ================================

    filteredProducts.forEach(product => {

        product.style.display = "flex";

        productsContainer.appendChild(product);

    });


    // ================================
    // UPDATE PRODUCTS COUNT
    // ================================

    productsCount.textContent =
        `Showing ${filteredProducts.length} products`;


    // ================================
    // NO PRODUCTS MESSAGE
    // ================================

    if (filteredProducts.length === 0) {

        noProducts.style.display = "block";

    } else {

        noProducts.style.display = "none";

    }

}


// ================================
// CATEGORY FILTER
// ================================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active from all buttons

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Add active to clicked button

        button.classList.add("active");


        // Get selected category

        selectedCategory = button.dataset.category;


        // Apply filters

        filterProducts();

    });

});


// ================================
// SEARCH FILTER
// ================================

searchInput.addEventListener("input", () => {

    filterProducts();

});


// ================================
// PRICE RANGE FILTER
// ================================

priceRange.addEventListener("input", () => {

    priceInput.value = priceRange.value;

    priceValue.textContent = `$${priceRange.value}`;

    filterProducts();

});


// ================================
// PRICE INPUT FILTER
// ================================

priceInput.addEventListener("input", () => {

    if (priceInput.value === "") {

        priceValue.textContent = "Any price";

        filterProducts();

        return;

    }

    let value = Number(priceInput.value);

    value = Math.max(0, Math.min(900, value));

    priceRange.value = value;

    priceValue.textContent = `$${value}`;

    filterProducts();

});


// ================================
// SORT FILTER
// ================================

sortSelect.addEventListener("change", () => {

    filterProducts();

});


// ================================
// ADD TO CART & VIEW BUTTONS
// ================================

productsContainer.addEventListener("click", (event) => {

    const cartButton = event.target.closest(".cart-btn");

    const viewButton = event.target.closest(".view-btn");


    // ================================
    // ADD TO CART
    // ================================

    if (cartButton) {

        const originalText = "Add to Cart";

        cartButton.textContent = "Added ✓";

        cartButton.classList.add("added");

        setTimeout(() => {

            cartButton.textContent = originalText;

            cartButton.classList.remove("added");

        }, 1500);

    }


    // ================================
    // VIEW PRODUCT
    // ================================

    if (viewButton) {

        const card = viewButton.closest(".product-card");

        const data = getProductData(card);

        alert(

            `Product: ${data.name}\n` +

            `Category: ${data.category}\n` +

            `Price: $${data.price}\n` +

            `Rating: ${data.rat}\n` +

            `Reviews: ${data.reviews}`

        );

    }

});


// ================================
// INITIAL DISPLAY
// ================================

filterProducts();
