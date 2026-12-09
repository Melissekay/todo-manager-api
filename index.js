import express from "express";
import connectDB from "./config/db.js";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  
} from "./controllers/taskController.js";



const app = express();
const PORT = 3001;

connectDB();
app.use(express.json());


app.post("/tasks", createTask);
app.get("/tasks", getTasks);
app.get("/tasks/:id", getTaskById);
app.put("/tasks/:id", updateTask);
app.delete("/tasks/:id", deleteTask);




app.listen(PORT, () => {
  console.log(`Server is running ON http://localhost:${PORT}`);
});
