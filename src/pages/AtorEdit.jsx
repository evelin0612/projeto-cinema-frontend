import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function AtorEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [personagemFrequente, setPersonagemFrequente] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [cacheMedio, setCacheMedio] = useState("");

  useEffect(() => {
    const fetchAtor = async () => {
      try {
        const response = await api.get(`/atores/${id}`);
        const { nome, personagemFrequente, dataNascimento, cacheMedio } = response.data;
        setNome(nome);
        setPersonagemFrequente(personagemFrequente);
        setDataNascimento(dataNascimento);
        setCacheMedio(cacheMedio);
      } catch (error) {
        console.error("Erro ao buscar ator:", error);
      }
    };
    fetchAtor();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/atores/${id}`, {
        nome,
        personagemFrequente,
        dataNascimento,
        cacheMedio: Number(cacheMedio),
      });
      alert("Ator atualizado!");
      navigate("/atores");
    } catch (error) {
      alert("Erro ao atualizar ator.");
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Ator</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Nome</label>
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Personagem</label>
          <input type="text" value={personagemFrequente} onChange={(e) => setPersonagemFrequente(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Nascimento</label>
          <input type="date" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Cache Médio</label>
          <input type="number" value={cacheMedio} onChange={(e) => setCacheMedio(e.target.value)} required />
        </div>
        <div className="form-row button-row">
          <button type="submit">Salvar</button>
        </div>
      </form>
    </div>
  );
}

export default AtorEdit;