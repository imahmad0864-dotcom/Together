require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

// database
const connectdb = require('./config/db')

// routes
const authRoute = require('./routes/authRoute')
const masterRoute = require('./routes/masterRoute')
const traderRoute = require('./routes/traderAccountRoutes')
const cryptoRoute = require('./routes/cryptoRoute')

const app = express()
app.use(express.json())
app.use(cors({
    credentials: true,
    origin: process.env.CLIENT_URL
}))
app.use(cookieParser())

connectdb()

// new user
app.use('/api/user', authRoute)
app.use('/api/master', masterRoute)
app.use('/api/trader', traderRoute)
app.use('/api/crypto', cryptoRoute)


// health
app.get('/health', (req,res)=> {
    res.json({"status": 200, "health": "Running"})
})
const port = process.env.PORT || 8000 
app.listen(port , ()=> console.log(`app running on port: ${port}`))
