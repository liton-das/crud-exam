const productApi = require('./api/productApi')

const router = require('express').Router()

router.use('/product',productApi)

module.exports = {
    router
}