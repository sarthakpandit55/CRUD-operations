const Todo = require('../models/todo');

exports.getTodoByid = async (req, res) => {
    try {
        const id= req.params.id
        const getById = await Todo.findOne({_id : id});

        if(!getById){
            res.status(404).json({
                success : false,
                message : "No data is found"
            })
        }

        res.status(200).json({
            success : true,
            data : getById,
            message : "Data found"
        })

    } catch (err) {
        console.error(err)
        res.status(500).json({
            success : false,
            message : "data not found"
        })
    }
}