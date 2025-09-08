import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Create from './Create';
import { BsCircleFill, BsCheckCircleFill, BsFillTrashFill } from 'react-icons/bs';
import './App.css';

function Home() {
  const [todos, setTodos] = useState([]);

  // Fetch todos from backend
  const fetchTodos = () => {
    axios.get('http://localhost:5000/get')
      .then(result => setTodos(result.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Toggle done
  const handleEdit = (id) => {
    axios.put('http://localhost:5000/update/' + id)
      .then(() => fetchTodos())
      .catch(err => console.log(err));
  };

  // Delete todo
  const handleDelete = (id) => {
    axios.delete('http://localhost:5000/delete/' + id)  // DELETE request
      .then(() => fetchTodos())
      .catch(err => console.log(err));
  };

  return (
    <div className="home">
      <h1>ToDo List</h1>
      <Create fetchTodos={fetchTodos} />
      <br />
      {todos.length === 0
        ? <div><h2>No Record</h2></div>
        : todos.map(todo => (
            <div className="task" key={todo._id}>
              <div className="checkbox" onClick={() => handleEdit(todo._id)}>
                {todo.done ? 
                  <BsCheckCircleFill className="icon" /> 
                  : <BsCircleFill className="icon" />
                }
                <span className="task-text">{todo.task}</span>
              </div>
              <BsFillTrashFill 
                className="icon trash" 
                onClick={() => handleDelete(todo._id)} // call delete on click
              />
            </div>
          ))
      }
    </div>
  );
}

export default Home;
