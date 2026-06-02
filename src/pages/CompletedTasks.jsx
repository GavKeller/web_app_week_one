import TaskList from "../components/TaskList";

function CompletedTasks({
  tasks,
  deleteTask,
  toggleComplete,
  clearCompletedTasks,
}) {
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div>
      <h1>Completed Tasks</h1>
      <p>These are the tasks you have already finished.</p>

      <button className="clear-btn" onClick={clearCompletedTasks}>
        Clear Completed Tasks
      </button>

      <TaskList
        tasks={completedTasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default CompletedTasks;