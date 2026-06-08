fetch("http://localhost:5000/products")
.then(response => response.json())
.then(data => {
    const productsDiv = document.getElementById("products");

    data.forEach(product => {
        productsDiv.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <h4>₹${product.price}</h4>
                <button>Add to Cart</button>
            </div>
        `;
    });
});