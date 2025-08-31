const express = require('express');
const router = express.Router();


const {createTodo} = require('../controllers/createTodo')
const {getTodo} = require('../controllers/getTodos');
const { getTodoByid } = require('../controllers/getTodoByid');
const { updateTodo } = require('../controllers/updateTod');
const { deleteTodo } = require('../controllers/deleteTodo');

router.post('/createTodo', createTodo);
router.get('/getTodos', getTodo);
router.get('/getTodos/:id', getTodoByid);
router.put('/updateTodo/:id', updateTodo);
router.delete('/deleteTodo/:id', deleteTodo);

module.exports = router;