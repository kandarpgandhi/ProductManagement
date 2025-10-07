const Product = require('../models/product')
const sequelize = require('../utils/db-connection')

const addProducst = async (req, res) => {
    try {
        const { itemName, description, price, quantity } = req.body
        const product = await Product.create({
            itemName: itemName,
            description: description,
            price: price,
            quantity: quantity
        })
        res.status(201).send('Product added')
    } catch (err) {
        res.status(500).send(err)
    }
}

const getProduct = async (req, res) => {
    try {
        const product = await Product.findAll()
        res.status(200).json(product)
    } catch (err) {
        res.status(500).send(err)
    }
}

const updateProduct = async (req, res) => {
    try {
        const id = req.params.id;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).send('Product not found');
        }

        if (product.quantity <= 0) {
            return res.status(200).send('Quantity is already 0');
        }

        product.quantity -= 1;
        await product.save();

        res.status(200).send('Quantity updated');
    } catch (err) {
        res.status(500).send(err);
    }
}


module.exports = { addProducst, getProduct, updateProduct }