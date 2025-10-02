
const express = require('express');
const bodyParser = require('body-parser') //
const app = express();
const cors = require('cors')

require('dotenv').config(); // Load environment variables from .env file
require('./Models/db') // database connection
const PORT = process.env.PORT || 8080




app.get('/ping', (req, res) => {
    res.send('PONG')
})
// app.get('/', (req, res) => {
//     res.send(`Hello from backend ${PORT} PORT`)
// })

app.use(bodyParser.json());
// so that we can only accept data from the particular frontend url
app.use(cors())

app.use('/auth', require('./Routes/AuthRouter'))
app.use('/products', require('./Routes/ProductRouters'))


app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})