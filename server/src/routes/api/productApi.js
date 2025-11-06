const { createProductController, updateProductController, getProductController, DeleteProductController } = require('../../controllers/productController')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })
const productApi=require('express').Router()

// getAllProduct
productApi.get('/getProduct',getProductController)
// create a product 
productApi.post('/addProduct',upload.single('image'),createProductController)
// update Product
productApi.post('/updateProduct/:id',updateProductController)
//delete product
productApi.delete('/:id',DeleteProductController)
module.exports= productApi