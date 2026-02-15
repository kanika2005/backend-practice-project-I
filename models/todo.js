const mongoose = require('mongoose');

const todoScema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    discription:{
        type:String,
        required:true
    },
    author:{
        type:String,
        default:"anonymous"
    }
    ,
    completed:{
        type: Date,
        default: Date.now}
        ,
        updated:{
            type: Date,
            default: Date.now
        }

});

module.exports = mongoose.model('Todo',todoScema);
