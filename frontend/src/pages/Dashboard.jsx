import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import api from "../services/api";

function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pendente",
  });

  async function loadTasks() {
    try {
      const response = await api.get("/Tasks");
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreateTask(e) {
    e.preventDefault();

    try {
      await api.post("/Tasks", formData);

      setFormData({
        title: "",
        description: "",
        status: "Pendente",
      });

      loadTasks();
    } catch (error) {
      alert("Erro ao criar tarefa.");
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/Tasks/${id}`);
      loadTasks();
    } catch (error) {
      alert("Erro ao excluir tarefa.");
    }
  }
async function handleEdit(task) {
  setEditingTaskId(task.id);

  setFormData({
    title: task.title,
    description: task.description,
    status: task.status,
  });
}

async function handleUpdateTask(e) {
  e.preventDefault();

  try {
    await api.put(`/Tasks/${editingTaskId}`, formData);

    setEditingTaskId(null);

    setFormData({
      title: "",
      description: "",
      status: "Pendente",
    });

    loadTasks();
  } catch (error) {
    alert("Erro ao atualizar tarefa.");
  }
}
  
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h2>Bem-vindo, {user?.name}</h2>
          <p>{user?.email}</p>
        </div>

        <button onClick={logout} style={styles.logoutButton}>
          Sair
        </button>
      </div>

      <form
  style={styles.form}
  onSubmit={
    editingTaskId
      ? handleUpdateTask
      : handleCreateTask
  }
>
        <h3>Nova Tarefa</h3>

        <input
          type="text"
          placeholder="Título"
          value={formData.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              title: e.target.value,
            })
          }
          style={styles.input}
        />

        <textarea
          placeholder="Descrição"
          value={formData.description}
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value,
            })
          }
          style={styles.textarea}
        />

        <select
          value={formData.status}
          onChange={(e) =>
            setFormData({
              ...formData,
              status: e.target.value,
            })
          }
          style={styles.input}
        >
          <option>Pendente</option>
          <option>Em andamento</option>
          <option>Concluída</option>
        </select>

        <button style={styles.createButton}>
          {editingTaskId ? "Atualizar Tarefa" : "Criar Tarefa"}
        </button>
      </form>

      <div style={styles.tasksContainer}>
        <h3>Minhas Tarefas</h3>

        {tasks.map((task) => (
          <div key={task.id} style={styles.taskCard}>
            <div>
              <h4>{task.title}</h4>
              <p>{task.description}</p>
              <strong>{task.status}</strong>
            </div>

            <div style={styles.actions}>
  <button
    onClick={() => handleEdit(task)}
    style={styles.editButton}
  >
    Editar
  </button>

  <button
    onClick={() => handleDelete(task.id)}
    style={styles.deleteButton}
  >
    Excluir
  </button>
</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  logoutButton: {
    padding: "10px 20px",
    background: "#dc2626",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "30px",
  },

  input: {
    padding: "12px",
    fontSize: "16px",
  },

  textarea: {
    padding: "12px",
    minHeight: "100px",
    fontSize: "16px",
  },

  createButton: {
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
  },

  tasksContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  taskCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  deleteButton: {
    padding: "10px",
    background: "#dc2626",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
  },
  actions: {
  display: "flex",
  gap: "10px",
},

editButton: {
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  cursor: "pointer",
  borderRadius: "8px",
},
};

export default Dashboard;