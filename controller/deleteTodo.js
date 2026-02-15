const Todo = require('../models/todo');

exports.deleteTodo = async(req,res)=>{
    try{  
         const { id } = req.params;

        const deletedTodo = await Todo.findByIdAndDelete(id);
        res.status(200).json({
            success:true,
            message:"todo deleted successfully"
        })  
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error while deleting todo",
            error:error.message
        })
    }   
}