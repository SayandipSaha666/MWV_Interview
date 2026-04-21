const mongoose = require("mongoose")

const TaskSchema = new mongoose.Schema({
    title: String,
    description: String,
    status: String,
    userId: String
},{
    timestamps: true
});

const Task = mongoose.models.Task || mongoose.model("Task",TaskSchema,"Tasks")

module.exports = {Task};