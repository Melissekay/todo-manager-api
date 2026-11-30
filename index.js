import express from 'express';

const app = express();

app.use(express.json());


const tasks = [
  { id: 1, title: "Openning bank account", status: "pending" },
  { id: 2, title: "going to the store", status: "in-progress" },
  { id: 3, title: "selling items", status: "completed" },
];


app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});


const PORT = 3000;


app.listen(PORT, () => {
    console.log(`Server is running ON http://localhost:${PORT}`);
})
app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  const sendError = (res, status, message) => {
  return res.status(status).json({ error: message });
};

  if (!task) {
    
    return sendError(res, 404, "Task not found");
  }
  res.json(task);
});

app.post("/tasks", (req, res) => {
  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
    title: req.body.title,
    status: req.body.status
  };

  tasks.push(newTask);

  res.status(201).json({
    message: "Task created successfully",
    task: newTask
  });
});


app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const updatedTask = {
    id: id,
    title: req.body.title,
    status: req.body.status
  };

  tasks[taskIndex] = updatedTask;

  res.status(200).json({
    message: "Task updated successfully",
    task: updatedTask
  });
});


app.patch("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if(!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  Object.assign(task, req.body);

  res.json({
    message: "Task updated successfully",
    task: task
  });
});


app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const deletedTask = tasks.splice(taskIndex, 1);
  res.json({
    message: "Task deleted successfully",
    task: deletedTask[0]
  });
});
