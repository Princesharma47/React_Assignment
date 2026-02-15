import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

function BoardPage() {
  const [tasks, setTasks] = useState([]);
  const [logs, setLogs] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  // Load from localStorage
  useEffect(() => {
    setTasks(JSON.parse(localStorage.getItem("tasks")) || []);
    setLogs(JSON.parse(localStorage.getItem("logs")) || []);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("logs", JSON.stringify(logs));
  }, [logs]);

  // Add Task
  const addTask = () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title,
      priority,
      status: "Todo",
      createdAt: new Date().toISOString(),
    };

    setTasks([...tasks, newTask]);
    setLogs([
      { text: `Task added: ${title}`, time: new Date().toLocaleTimeString() },
      ...logs,
    ]);

    setTitle("");
    setPriority("Medium");
    setError("");
  };

  // Drag handler
  const onDragEnd = (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    const movedTask = tasks.find((t) => t.id === draggableId);

    const updatedTasks = tasks.map((task) =>
      task.id === draggableId
        ? { ...task, status: destination.droppableId }
        : task
    );

    setTasks(updatedTasks);
    setLogs([
      {
        text: `Task moved: ${movedTask.title} → ${destination.droppableId}`,
        time: new Date().toLocaleTimeString(),
      },
      ...logs,
    ]);
  };

  // Delete Task
  const deleteTask = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!window.confirm("Delete this task?")) return;

    setTasks(tasks.filter((t) => t.id !== id));
    setLogs([
      {
        text: `Task deleted: ${task.title}`,
        time: new Date().toLocaleTimeString(),
      },
      ...logs,
    ]);
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task Board</h2>
      <button onClick={handleLogout}>Logout</button>

      {/* ADD TASK */}
      <div style={formStyle}>
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={addTask}>Add</button>
        {error && <span style={{ color: "red" }}>{error}</span>}
      </div>

      {/* BOARD */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          {["Todo", "Doing", "Done"].map((column) => (
            <Droppable droppableId={column} key={column}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={columnStyle}
                >
                  <h3>{column}</h3>

                  {tasks
                    .filter((task) => task.status === column)
                    .map((task, index) => (
                      <Draggable
                        key={task.id}
                        draggableId={task.id}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              ...taskStyle,
                              ...provided.draggableProps.style,
                            }}
                          >
                            <strong>{task.title}</strong>
                            <p>Priority: {task.priority}</p>
                            <button
                              style={{ color: "red" }}
                              onClick={() => deleteTask(task.id)}
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      {/* ACTIVITY LOG */}
      <h3 style={{ marginTop: "30px" }}>Activity Log</h3>
      <ul>
        {logs.slice(0, 5).map((log, index) => (
          <li key={index}>
            {log.text} — <small>{log.time}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

const formStyle = {
  marginTop: "20px",
  display: "flex",
  gap: "10px",
  alignItems: "center",
};

const columnStyle = {
  flex: 1,
  border: "1px solid #ccc",
  padding: "10px",
  borderRadius: "6px",
  minHeight: "250px",
};

const taskStyle = {
  border: "1px solid #999",
  padding: "8px",
  marginBottom: "8px",
  borderRadius: "4px",
  background: "#f9f9f9",
};

export default BoardPage;
