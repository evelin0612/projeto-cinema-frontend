import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function DiretorEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [nacionalidade, setNacionalidade] = useState("");
  const [idade, setIdade] = useState("");
  const [premios, setPremios] = useState("");

  useEffect(() => {
    const fetchDiretor = async () => {
      try {
        const response = await api.get(`/diretores/${id}`);
        const { nome, nacionalidade, idade, premios } = response.data;
        setNome(nome);
        setNacionalidade(nacionalidade);
        setIdade(idade);
        setPremios(premios);
      } catch (error) {
        console.error("Erro ao buscar diretor:", error);
      }
    };
    fetchDiretor();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/diretores/${id}`, {
        nome,
        nacionalidade,
        idade: Number(idade),
        premios: Number(premios),
      });
      alert("Diretor atualizado!");
      navigate("/diretores");
    } catch (error) {
      alert("Erro ao atualizar diretor.");
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Diretor</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Nome</label>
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
          <label>Prêmios</label>
          <input type="number" value={premios} onChange={(e) => setPremios(e.target.value)} required />
        </div>
        <div className="form-row button-row">
          <button type="submit">Salvar</button>
        </div>
      </form>
    </div>
  );
}

export default DiretorEdit;