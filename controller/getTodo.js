const todo = require('../models/todo');

exports.getTodo = async(req,res)=>{
    try{
        //fetch all todo from db
        const todos = await todo.find({});

        //response
        res.status(200).json({
            success:true,
            data:todos,
            message:"All todos fetched successfully"
        })

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error while fetching todos",
            error:error.message
        })
    }
}




exports.getTodoId = async(req,res)=>{
    try{
        //fetch todo from db by id
        const todos = await todo.findById(req.params.id);

        //response
        res.status(200).json({
            success:true,
            data:todos,
            message:"Todo fetched successfully"
        })

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error while fetching todo",
            error:error.message
        })
    }
}