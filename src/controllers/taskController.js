import Task from "../models/taskModel.js";

export const getTasks = async (req, res) => {
    const tasks = await Task.find({ user: req.user._id });
    res.json(tasks);
};

export const createTask = async (req, res) => {
    const { title } = req.body;

    const task = await Task.create({
        title,
        user: req.user._id
    });

    res.json({ message: "Task created successfully", task });
};

export const updateTask = async (req, res) => {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (task.user.toString() !== req.user._id.toString())
        return res.status(401).json({ message: "Unauthorized" });

    task.completed = !task.completed;
    await task.save();

    res.json({ message: "Task updated successfully", task });
};

export const deleteTask = async (req, res) => {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (task.user.toString() !== req.user._id.toString())
        return res.status(401).json({ message: "Unauthorized" });

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });
};
