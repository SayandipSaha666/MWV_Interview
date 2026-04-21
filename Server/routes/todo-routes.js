const express = require('express')
const todoRouter = express.Router()

const {addNewTask, getAllTasks, updateTask, deleteTask} = require('../controllers/task-controller/task-contoller')

todoRouter.post('/add',addNewTask)
todoRouter.get('/all/:id',getAllTasks)
todoRouter.put('/update',updateTask)
todoRouter.delete('/delete/:id',deleteTask)

module.exports = todoRouter;