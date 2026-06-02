import TaskList from "../components/TaskList";

function ActiveTasks({ tasks, deleteTask, toggleComplete }) {
  const activeTasks = tasks.filter((task) => !task.completed);

  return (
    <div>
      <h1>Active Tasks</h1>
      <p>These are the tasks that still need to be finished.</p>

      <TaskList
        tasks={activeTasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default ActiveTasks;