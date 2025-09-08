const express = require("express");
const mongoose = require('mongoose');
const cors = require('cors');
const TodoModel = require('./Models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb+srv://namitha:namita123@cluster0.kxlnuni.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Root route
app.get('/', (req, res) => {
  TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

// Fetch all todos
app.get('/get', (req, res) => {
  TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

// Toggle 'done' status
app.put('/update/:id', async (req, res) => {
  try {
    const todo = await TodoModel.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    todo.done = !todo.done; // toggle
    await todo.save();

    res.json(todo);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Delete
app.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTodo = await TodoModel.findByIdAndDelete(id);
    if (!deletedTodo) return res.status(404).json({ message: "Todo not found" });
    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});


// Add new todo
app.post('/add', (req, res) => {
  const task = req.body.task;
  TodoModel.create({ task })
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
