import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import ActiveTasks from "./pages/ActiveTasks";
import CompletedTasks from "./pages/CompletedTasks";
import About from "./pages/About";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    console.log("Tasks updated:", tasks);
  }, [tasks]);

  function addTask(taskText, priority) {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      priority: priority,
    };

    setTasks([...tasks, newTask]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleComplete(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function clearCompletedTasks() {
    setTasks(tasks.filter((task) => !task.completed));
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <nav className="nav">
          <Link to="/">Dashboard</Link>
          <Link to="/active">Active</Link>
          <Link to="/completed">Completed</Link>
          <Link to="/about">About</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                addTask={addTask}
                deleteTask={deleteTask}
                toggleComplete={toggleComplete}
                clearCompletedTasks={clearCompletedTasks}
              />
            }
          />

          <Route
            path="/active"
            element={
              <ActiveTasks
                tasks={tasks}
                deleteTask={deleteTask}
                toggleComplete={toggleComplete}
              />
            }
          />

          <Route
            path="/completed"
            element={
              <CompletedTasks
                tasks={tasks}
                deleteTask={deleteTask}
                toggleComplete={toggleComplete}
                clearCompletedTasks={clearCompletedTasks}
              />
            }
          />

          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;