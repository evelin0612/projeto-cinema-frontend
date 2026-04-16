import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function AtorCreate() {
  const [nome, setNome] = useState("");
  const [personagemFrequente, setPersonagemFrequente] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [cacheMedio, setCacheMedio] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/atores", {
        nome,
        personagemFrequente,
        dataNascimento,
        cacheMedio: Number(cacheMedio),
      });

      setNome("");
      setPersonagemFrequente("");
      setDataNascimento("");
      setCacheMedio("");
      alert("Ator cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro:", error.response?.data || error.message);
      alert("Erro ao cadastrar ator.");
    }
  };

  return (
    <div className="create-container">
      <h2>Cadastrar Ator</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Nome do Ator</label>
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Papel/Personagem Famoso</label>
          <input type="text" value={personagemFrequente} onChange={(e) => setPersonagemFrequente(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Data de Nascimento</label>
          <input type="date" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Cache Médio (U$)</label>
          <input type="number" value={cacheMedio} onChange={(e) => setCacheMedio(e.target.value)} required />
        </div>
        <div className="form-row button-row">
          <button type="submit">Cadastrar Ator</button>
        </div>
      </form>
    </div>
  );
}

export default AtorCreate;