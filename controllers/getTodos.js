const Todo = require("../models/todo");

exports.getTodo = async(req, res) => {
    try {
        const todo = await Todo.find({});

        res.status(200).json({
            success : true,
            data : todo,
            message : " entire data has been fetched"
        })
    } 
    catch (err) {
        console.error(err);
        res.status("500").json({
            success : false,
            error : err.message,
            message : "server error"
        })
        
    }
}