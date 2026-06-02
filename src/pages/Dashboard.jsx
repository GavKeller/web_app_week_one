import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Dashboard({
  tasks,
  addTask,
  deleteTask,
  toggleComplete,
  clearCompletedTasks,
}) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const activeTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Add tasks and view your full task list here.</p>

      <TaskForm addTask={addTask} />

      <div className="counter">
        <p>Total Tasks: {tasks.length}</p>
        <p>Active Tasks: {activeTasks}</p>
        <p>Completed Tasks: {completedTasks}</p>
      </div>

      <button className="clear-btn" onClick={clearCompletedTasks}>
        Clear Completed Tasks
      </button>

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default Dashboard;