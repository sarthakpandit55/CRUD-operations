const express = require('express');
const dotenv = require('dotenv');
const todoRoutes = require('./routes/todoRoute');

const app = express();
// load config from env file
dotenv.config();
const PORT = process.env.PORT || 4000;

// middlewares
app.use(express.json());

// routes
app.use('/api/v1', todoRoutes);

// listening app
app.listen(PORT,() => console.log(`App is running on ${PORT}`))

const dbConnect = require('./config/database');
dbConnect();

// default route

app.get('/', (req,res)=> {
    res.send('<h1>Hello</h1>')
})