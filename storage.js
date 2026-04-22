const database = [
    {
        id: 1,
        name: "baju",
        status: "In Stock",
        price: 5000,
        description: "kemeja pria",
        quantity: 1,
        color: "hitam",
        material: "katun",
        brand: "lokal",
    },
    {
        id: 2,
        name: "celana",
        status: "Out of Stock",
        price: 10000,
        description: "celana pria",
        quantity: 1,
        color: "biru",
        material: "katun",
        brand: "lokal",
    },
]
function getProducts() {
    let products = JSON.parse(localStorage.getItem('products'))
    if (!products) {
        localStorage.setItem('products', JSON.stringify(database))
        products = JSON.parse(localStorage.getItem("products"))
    }
    console.log(products)
    return products
}

