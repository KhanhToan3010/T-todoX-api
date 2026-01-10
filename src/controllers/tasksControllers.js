import Task from "../modules/task.js";



export const getAllTasks = async(req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 })
    //throw new Error("Database error")
    res.status(200).json(tasks)
  } catch (error) {
    console.error("Error getting all tasks:", error)
    res.status(500).json({message: "Internal server error"})
  }

  }

export const creatTask = async (req, res) => {
  try {
    const { title } = req.body
    const task = new Task({ title })

    const newTask = await task.save()
    res.status(201).json(newTask)
  } catch (error) {
    console.error("Error calling creat tasks:", error)
    res.status(500).json({message: "Internal server error"})
  }
    }

export const updateTask = async (req, res) => {
  try {
    const { title, status, completedAt } = req.body
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, status, completedAt },
      { new: true }
    )

    if(!updatedTask) {
      return res.status(404).json({ message: "Task not found" })
    }

    res.status(200).json(updatedTask)
  } catch (error) {
    console.error("Error updating tasks:", error)
    res.status(500).json({message: "Internal server error"})
  }
  }

export const deletetask = async (req, res) => {
    try {
      const deletedTask = await Task.findByIdAndDelete(req.params.id)
      if(!deletedTask) {
        return res.status(404).json({ message: "Task not found" })
      }
      res.status(200).json(deletedTask)
    } catch (error) {
      console.error("Error deleting tasks:", error)
      res.status(500).json({message: "Internal server error"})
    }
  }