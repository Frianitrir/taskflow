import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [isRegister, setIsRegister] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const endpoint = isRegister
        ? "/Auth/register"
        : "/Auth/login";

      const response = await api.post(endpoint, formData);

      login(response.data);

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data ||
        "Erro ao realizar autenticação."
      );
    }
  }

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h1>Gerenciador de Tarefas</h1>

        {isRegister && (
          <input
            type="text"
            placeholder="Nome"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            style={styles.input}
          />
        )}

        <input
          type="email"
          placeholder="E-mail"
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Senha"
          value={formData.password}
          onChange={(e) =>
            setFormData({
              ...formData,
              password: e.target.value,
            })
          }
          style={styles.input}
        />

        <button style={styles.button}>
          {isRegister ? "Cadastrar" : "Entrar"}
        </button>

        <p
          style={styles.link}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Já possui conta? Entrar"
            : "Não possui conta? Cadastre-se"}
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    background: "white",
    padding: "40px",
    borderRadius: "10px",
    width: "350px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },

  input: {
    padding: "12px",
    fontSize: "16px",
  },

  button: {
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    borderRadius: "8px",
  },

  link: {
    color: "#2563eb",
    cursor: "pointer",
    textAlign: "center",
  },
};

export default Login;