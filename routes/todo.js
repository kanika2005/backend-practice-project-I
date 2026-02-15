const express = require('express');
const router = express.Router();

//import controller
const {createTodo} = require('../controller/createtodo');
const {getTodo,getTodoId} = require('../controller/getTodo');
const {updateTodo} = require('../controller/updateTodo');
const {deleteTodo} = require('../controller/deleteTodo');
//Defines API endpoint.
//When POST request hits /createTodo → call createTodo.
router.post("/createTodo",createTodo);
router.get("/getTodo",getTodo);
router.get("/getTodo/:id",getTodoId);   
router.delete("/deleteTodo/:id",deleteTodo);
router.put("/updateTodo/:id",updateTodo);
module.exports = router;
