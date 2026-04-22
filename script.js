const productDisplay = document.getElementById("productDisplay")
function renderProducts() {
    const products = getProducts()
    productDisplay.innerText = null
    products.forEach(p => {
        let productlist = document.createElement("li")
        productlist.innerHTML = `
            <h4>${p.name}</h4>
            <div>
                <p>${p.description}</p>
            </div>
            `
        productDisplay.append(productlist)
    })
}

renderProducts()

