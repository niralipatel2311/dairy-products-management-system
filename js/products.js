
// Sample product data
// Later, this data will come from the ASP.NET Core Web API.

let products = [
    {
        id: 1,
        name: "Fresh Cow Milk",
        price: 65,
        unit: "1 Litre",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Fresh Paneer",
        price: 120,
        unit: "500 Gram",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Pure Dairy Ghee",
        price: 650,
        unit: "1 Litre",
        image: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Fresh Curd",
        price: 50,
        unit: "500 Gram",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Fresh Butter",
        price: 90,
        unit: "200 Gram",
        image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Buttermilk",
        price: 30,
        unit: "500 ML",
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80"
    }
];

let selectedProductId = null;

// Load all products
function loadProducts() {
    const productList = document.getElementById("productList");
    const productCount = document.getElementById("productCount");
    const emptyMessage = document.getElementById("emptyMessage");

    productCount.textContent = products.length;

    if (products.length === 0) {
        productList.innerHTML = "";
        emptyMessage.classList.remove("d-none");
        return;
    }

    emptyMessage.classList.add("d-none");

    productList.innerHTML = products.map(product => `
        <div class="col-sm-6 col-lg-4 col-xl-3">
            <div class="product-list-card">

                <img
                    src="${product.image}"
                    alt="${escapeHtml(product.name)}"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/600x400?text=Dairy+Product'">

                <div class="product-list-card-body">

                    <h5>${escapeHtml(product.name)}</h5>

                    <p class="product-list-price">
                        ₹${Number(product.price).toFixed(2)}
                    </p>

                    <p class="product-list-unit">
                        ${escapeHtml(product.unit)}
                    </p>

                    <div class="product-actions">

                        <a href="product-details.html?id=${product.id}"
                           class="btn btn-outline-primary btn-sm">
                            <i class="bi bi-eye me-1"></i>
                            View Details
                        </a>

			<a href="add-product.html?id=${product.id}"
   				class="btn btn-outline-success btn-sm d-flex align-items-center justify-content-center">
    				<i class="bi bi-pencil me-1"></i>
    				Edit
			</a>

                        <button type="button"
                                class="btn btn-outline-danger btn-sm"
                                onclick="showDeleteConfirmation(${product.id})">
                            <i class="bi bi-trash me-1"></i>
                            Delete
                        </button>

                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

// Escape text before inserting sample/API data into HTML
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Open delete confirmation modal
function showDeleteConfirmation(productId) {
    selectedProductId = productId;

    const product = products.find(p => p.id === productId);

    if (!product) return;

    document.getElementById("deleteProductName").textContent =
        product.name;

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("deleteProductModal")
    );

    modal.show();
}

// Delete selected product
function deleteProduct() {
    if (selectedProductId === null) return;

    products = products.filter(
        product => product.id !== selectedProductId
    );

    selectedProductId = null;

    loadProducts();

    const modalElement = document.getElementById("deleteProductModal");
    const modal = bootstrap.Modal.getInstance(modalElement);

    if (modal) {
        modal.hide();
    }
}

// Initialize page
document.addEventListener("DOMContentLoaded", function () {

    loadProducts();

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    document.getElementById("confirmDeleteBtn")
        .addEventListener("click", deleteProduct);

});
