

export const getAllTasks =(req, res) => {
  res.status(200).send('Hello World! Im Toandev come from Vietnam');
  }

export const creatTask = (req, res) => {
    res.status(201).json({message: "Task created successfully"});
    }

export const updateTask = (req, res) => {
  res.status(200).json({message: "Task updated successfully"});
  }

export const deletetask = (req, res) => {
  res.status(200).json({message: "Task deleted successfully"});
  }