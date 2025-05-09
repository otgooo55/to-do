export const Task = ({ task, removeTaskById, toggleCheckbox }) => {
  const handleToggleCheckBox = () => {
    toggleCheckbox(task.id);
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        backgroundColor: "#F3F4F6",
        padding: "12px 16px",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={handleToggleCheckBox}
        ></input>
        <p style={{ textDecoration: task.isCompleted ? "line-through" : "" }}>
          {task.taskName}
        </p>
      </div>
      <div>
        <button onClick={() => removeTaskById(task.id)}>Delete</button>
      </div>
      <butt on>All</butt>
      <button>Active</button>
      <button>Completed</button>
    </div>
  );
};
