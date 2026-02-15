const Todo = require('../models/todo');

exports.updateTodo = async (req,res) => {
    try{            
        const { id } = req.params;
        const { title, discription } = req.body;

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            {
                title,
                discription,
                updated: Date.now()
            },
            { new: true } // returns updated doc
        );
        
        res.status(200).json({
            success:true,
            data:updatedTodo,
            message:"todo updated successfully"
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error while updating todo",
            error:error.message
        });
    }
}
