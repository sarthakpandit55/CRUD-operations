const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const dbConnect = () =>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(() => console.log("Database Connected Successfully"))
    .catch((error) =>{
        console.log("Issue in the connection");
        console.error(error.message);
        process.exit(1);        
    })
}

module.exports = dbConnect;