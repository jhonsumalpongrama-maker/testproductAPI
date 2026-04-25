const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON data in request bodies
app.use(express.json());

// "Table" simulation using an array
// Columns: id, product, price
let products = [
    { id: 1, product: "Laptop", price: 999.99 },
    { id: 2, product: "Mouse", price: 25.50 }
];

// 1. GET ALL PRODUCTS
app.get('/api/products', (req, res) => {
    res.json(products);
});

// 2. GET SINGLE PRODUCT BY ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.json(product);
});

// 3. CREATE A PRODUCT (POST)
app.post('/api/products', (req, res) => {
    const newProduct = {
        id: products.length + 1, // Simple ID generation
        product: req.body.product,
        price: req.body.price
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// 4. UPDATE A PRODUCT (PUT)
app.put('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');

    product.product = req.body.product;
    product.price = req.body.price;
    res.json(product);
});

// 5. DELETE A PRODUCT (DELETE)
app.delete('/api/products/:id', (req, res) => {
    const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
    if (productIndex === -1) return res.status(404).send('Product not found');

    const deletedProduct = products.splice(productIndex, 1);
    res.json(deletedProduct);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});