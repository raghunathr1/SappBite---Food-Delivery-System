const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const foodRouts = require('./routes/foodRoutes')
dotenv.config()
const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

// Server Running

app.get('/',(req, res)=>{
    res.status(200).json({
        success:true,
        message:"Running Successfully"
    })
})

app.use('/api/auth', authRoutes)
app.use('/api/foods', foodRouts)


const PORT = process.env.PORT || 5000;

const startServer = async ()=>{
    await  connectDB()
    app.listen(PORT, ()=>{
    console.log(`Server running successfully on ${PORT}`)
})

}
startServer()
