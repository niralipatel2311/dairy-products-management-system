
const STORAGE_KEY = "freshDairyProducts";

let selectedImage = null;

// Sample initial products
const sampleProducts = [
    {
        id: 1,
        name: "Fresh Cow Milk",
        description: "Fresh and nutritious cow milk for everyday use.",
        price: 65,
        category: "Milk",
        quantity: "1 Litre",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Fresh Paneer",
        description: "Soft and fresh paneer for delicious Indian dishes.",
        price: 120,
        category: "Paneer",
        quantity: "500 Gram",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Pure Dairy Ghee",
        description: "Rich and aromatic dairy ghee.",
        price: 650,
        category: "Ghee",
        quantity: "1 Litre",
        image: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Fresh Curd",
        description: "Fresh and creamy curd for everyday meals.",
        price: 50,
        category: "Curd",
        quantity: "500 Gram",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
    }
];

// Get products from localStorage
function getProducts() {
    const storedProducts = localStorage.getItem(STORAGE_KEY);

    if (storedProducts !== null) {
        try {
            const parsedProducts = JSON.parse(storedProducts);
            return Array.isArray(parsedProducts) ? parsedProducts : [];
        } catch {
            return [];
        }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProducts));

    return [...sampleProducts];
}

// Save products to localStorage
function saveProducts(products) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// Show success/error message
function showMessage(message, type) {
    const messageElement = document.getElementById("formMessage");

    messageElement.textContent = message;
    messageElement.className = `alert alert-${type}`;
}

// Load image preview
document.getElementById("productImage").addEventListener("change", function (event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select a JPG, PNG or WEBP image.");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image size must be less than 5 MB.");
        this.value = "";
        return;
    }

    selectedImage = file;

    const imagePreview = document.getElementById("imagePreview");
    const imagePlaceholder = document.getElementById("imagePlaceholder");

    const reader = new FileReader();

    reader.onload = function (e) {
        imagePreview.src = e.target.result;
        imagePreview.classList.remove("d-none");
        imagePlaceholder.classList.add("d-none");
    };

    reader.readAsDataURL(file);
});

// Display existing image
function displayExistingImage(image) {

    if (!image) {
        return;
    }

    const imagePreview = document.getElementById("imagePreview");
    const imagePlaceholder = document.getElementById("imagePlaceholder");

    imagePreview.src = image;
    imagePreview.classList.remove("d-none");
    imagePlaceholder.classList.add("d-none");
}

// Load product data for editing
function loadProductForEdit(productId) {

    const products = getProducts();

    const product = products.find(p => p.id === productId);

    if (!product) {
        showMessage("Product not found.", "danger");
        document.getElementById("saveButton").disabled = true;
        return;
    }

    document.getElementById("productId").value = product.id;
    document.getElementById("productName").value = product.name;
    document.getElementById("category").value = product.category;
    document.getElementById("description").value = product.description;
    document.getElementById("price").value = product.price;
    document.getElementById("quantity").value = product.quantity;

    displayExistingImage(product.image);

    document.getElementById("pageTitle").textContent = "Update Product";
    document.getElementById("formHeading").textContent = "Update Product Information";

    document.getElementById("saveButton").innerHTML =
        '<i class="bi bi-pencil-square me-2"></i> Update Product';

    document.title = "Update Product | FreshDairy";
}

// Submit product form
document.getElementById("productForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const productId = document.getElementById("productId").value;

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();
    const price = Number(document.getElementById("price").value);
    const quantity = document.getElementById("quantity").value.trim();

    if (!name || !category || !description || !quantity) {
        showMessage("Please fill in all required fields.", "danger");
        return;
    }

    if (!Number.isFinite(price) || price <= 0 || price > 1000000) {
        showMessage("Please enter a valid price.", "danger");
        return;
    }

    const products = getProducts();

    const existingProduct = productId
        ? products.find(p => p.id === Number(productId))
        : null;

    if (productId && !existingProduct) {
        showMessage("Product not found. Please return to the product list.", "danger");
        return;
    }

    // Preserve existing image when editing without selecting a new one.
    // A newly selected image is stored as a data URL for this demo.
    const saveProduct = function (image) {

        const productData = {
            id: productId ? Number(productId) : Date.now(),
            name: name,
            category: category,
            description: description,
            price: price,
            quantity: quantity,
            image: image
        };

        if (productId) {

            const index = products.findIndex(
                p => p.id === Number(productId)
            );

            products[index] = productData;

            showMessage("Product updated successfully!", "success");

        } else {

            products.push(productData);

            showMessage("Product added successfully!", "success");
        }

        try {
            saveProducts(products);
        } catch (error) {
            showMessage("Unable to save product. The image may be too large for browser storage.", "danger");
            return;
        }

        document.getElementById("productForm").reset();
        document.getElementById("productId").value = "";
        selectedImage = null;

        document.getElementById("imagePreview").src = "";
        document.getElementById("imagePreview").classList.add("d-none");
        document.getElementById("imagePlaceholder").classList.remove("d-none");

        setTimeout(() => {
            window.location.href = "products.html";
        }, 1000);
    };

    if (selectedImage) {

        const reader = new FileReader();

        reader.onload = function (e) {
            saveProduct(e.target.result);
        };

        reader.onerror = function () {
            showMessage("Unable to read the selected image.", "danger");
        };

        reader.readAsDataURL(selectedImage);

    } else {

        const existingImage = existingProduct
            ? existingProduct.image
            : "";

        if (!existingImage) {
            showMessage("Please select a product image.", "danger");
            return;
        }

        saveProduct(existingImage);
    }
});

// Initialize page
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    if (params.has("id")) {

        if (Number.isInteger(productId) && productId > 0) {
            loadProductForEdit(productId);
        } else {
            showMessage("Invalid product ID.", "danger");
            document.getElementById("saveButton").disabled = true;
        }

    }
});
