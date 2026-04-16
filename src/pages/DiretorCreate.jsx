import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function DiretorCreate() {
  const [nome, setNome] = useState("");
  const [nacionalidade, setNacionalidade] = useState("");
  const [idade, setIdade] = useState("");
  const [premios, setPremios] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/diretores", {
        nome,
        nacionalidade,
        idade: Number(idade),
        premios: Number(premios),
      });

      setNome("");
      setNacionalidade("");
      setIdade("");
      setPremios("");
      alert("Diretor cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro:", error.response?.data || error.message);
      alert("Erro ao cadastrar diretor.");
    }
  };

  return (
    <div className="create-container">
      <h2>Cadastrar Diretor</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Nome Completo</label>
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Nacionalidade</label>
          <input type="text" value={nacionalidade} onChange={(e) => setNacionalidade(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Idade</label>
          <input type="number" value={idade} onChange={(e) => setIdade(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Qtd. de Prêmios (Oscars, etc)</label>
          <input type="number" value={premios} onChange={(e) => setPremios(e.target.value)} required />
        </div>
        <div className="form-row button-row">
          <button type="submit">Cadastrar Diretor</button>
        </div>
      </form>
    </div>
  );
}

export default DiretorCreate;