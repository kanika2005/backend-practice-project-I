const todo = require('../models/todo');

//async because not trying to stop site (no wait)
const createTodo = async (req,res)=>{
    try{
        //extracting data from body of request
        const {title,discription} = req.body;
        //creating new object and inserting in db
        const newTodo = await todo.create({
            title,
            discription
        })

        res.status(200).json({
            success:true,
            data:newTodo,
            message:"todo created successfully"}
        )
    }
    catch(error){
        console.error(error);
        console.log("error in creating todo");
        res.status(500).json({
            success:false,
            message:"internal server error"
        })
    }
}


module.exports = { createTodo};