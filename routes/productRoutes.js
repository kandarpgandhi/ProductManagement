const express = require('express')
const router = express.Router()
const productController = require('../controller/productController')

router.post('/', productController.addProducst)
router.get('/', productController.getProduct)
router.put('/:id', productController.updateProduct)

module.exports = router