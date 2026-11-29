
// Sample featured products
// Later, replace this array with data from the ASP.NET Core Web API.

const featuredProducts = [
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
    }
];

// Load featured products
function loadFeaturedProducts() {
    const productContainer = document.getElementById("featuredProducts");

    if (!productContainer) return;

    productContainer.innerHTML = featuredProducts.map(product => `
        <div class="col-sm-6 col-lg-3">
            <div class="product-card">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/600x400?text=Dairy+Product'">

                <div class="product-card-body">
                    <h5>${product.name}</h5>

                    <p class="product-price">
                        ₹${product.price}
                    </p>

                    <p class="product-unit">${product.unit}</p>

                    <a href="product-details.html?id=${product.id}"
                       class="btn btn-outline-primary w-100">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    `).join("");
}

// Set current year in footer
function setCurrentYear() {
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Initialize homepage
document.addEventListener("DOMContentLoaded", function () {
    loadFeaturedProducts();
    setCurrentYear();
});
