
// Sample product data
// Keep these IDs and product values consistent with products.js.

const products = [
    {
        id: 1,
        name: "Fresh Cow Milk",
        description: "Enjoy fresh and nutritious cow milk for your everyday needs. It is suitable for drinking, tea, coffee and preparing your favourite recipes.",
        price: 65,
        category: "Milk",
        quantity: "1 Litre",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 2,
        name: "Fresh Paneer",
        description: "Soft and fresh paneer, perfect for preparing delicious Indian dishes such as paneer tikka, paneer butter masala and more.",
        price: 120,
        category: "Paneer",
        quantity: "500 Gram",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 3,
        name: "Pure Dairy Ghee",
        description: "Rich and aromatic dairy ghee that adds traditional flavour to your everyday meals and favourite recipes.",
        price: 650,
        category: "Ghee",
        quantity: "1 Litre",
        image: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 4,
        name: "Fresh Curd",
        description: "Fresh and creamy curd that can be enjoyed with meals or used to prepare raita, lassi and other delicious dishes.",
        price: 50,
        category: "Curd",
        quantity: "500 Gram",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 5,
        name: "Fresh Butter",
        description: "Creamy butter for spreading on bread, cooking and adding flavour to your favourite dishes.",
        price: 90,
        category: "Butter",
        quantity: "200 Gram",
        image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 6,
        name: "Buttermilk",
        description: "A refreshing dairy drink that can be enjoyed with everyday meals.",
        price: 30,
        category: "Buttermilk",
        quantity: "500 ML",
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=85"
    }
];

// Get product ID from URL
function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return Number(params.get("id"));
}

// Escape product text before inserting it into HTML
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Display product details
function loadProductDetails() {

    const productId = getProductId();

    const product = products.find(
        p => p.id === productId
    );

    const productContainer =
        document.getElementById("productDetails");

    const notFoundMessage =
        document.getElementById("productNotFound");

    if (!product || !Number.isInteger(productId) || productId <= 0) {
        productContainer.classList.add("d-none");
        notFoundMessage.classList.remove("d-none");
        return;
    }

    productContainer.innerHTML = `
        <div class="product-details-container">

            <div class="row align-items-center g-4">

                <!-- Product Image -->
                <div class="col-lg-6">

                    <img
                        src="${product.image}"
                        alt="${escapeHtml(product.name)}"
                        class="product-details-image"
                        onerror="this.src='https://placehold.co/800x600?text=Dairy+Product'">

                </div>

                <!-- Product Information -->
                <div class="col-lg-6">

                    <div class="product-details-info">

                        <span class="product-badge">
                            ${escapeHtml(product.category)}
                        </span>

                        <h2 class="mt-3">
                            ${escapeHtml(product.name)}
                        </h2>

                        <p class="product-details-description">
                            ${escapeHtml(product.description)}
                        </p>

                        <div class="product-details-price">
                            ₹${Number(product.price).toFixed(2)}
                        </div>

                        <div class="product-meta">
                            <span>Category</span>
                            <span>${escapeHtml(product.category)}</span>
                        </div>

                        <div class="product-meta">
                            <span>Quantity</span>
                            <span>${escapeHtml(product.quantity)}</span>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    `;

    document.title = `${product.name} | FreshDairy`;
}

// Initialize page
document.addEventListener("DOMContentLoaded", function () {

    loadProductDetails();

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

});
