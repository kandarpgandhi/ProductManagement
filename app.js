const express = require('express')
const cors = require('cors')
const path = require('path')
const sequlize = require('./utils/db-connection')
const Product = require('./models/product')
const productRoutes = require('./routes/productRoutes')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use('/product', productRoutes)

sequlize.sync({ force: true }).then(() => {
    app.listen(3000, () => {
        console.log('Server is running')
    })
})