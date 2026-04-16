import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function FilmeEdit() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const [diretor, setDiretor] = useState("");
  const [diretores, setDiretores] = useState([]); 

  useEffect(() => {
    const fetchFilme = async () => {
      try {
        const response = await api.get(`/filmes/${id}`);
        const { titulo, genero, ano, diretor } = response.data;
        setTitulo(titulo);
        setGenero(genero);
        setAno(ano);
        setDiretor(diretor._id || diretor); 
      } catch (error) {
        console.error("Erro ao buscar filme:", error);
      }
    };

    const fetchDiretores = async () => {
      try {
        const response = await api.get("/diretores");
        setDiretores(response.data);
      } catch (error) {
        console.error("Erro ao buscar diretores:", error);
      }
    };

    fetchFilme();
    fetchDiretores();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/filmes/${id}`, {
        titulo,
        genero,
        ano: Number(ano),
        diretor,
      });

      alert("Filme atualizado com sucesso!");
      navigate("/filmes"); 
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      alert("Erro ao atualizar filme.");
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Filme</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Título</label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <label>Gênero</label>
          <input
            type="text"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <label>Ano</label>
          <input
            type="number"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <label>Diretor</label>
          <select
            value={diretor}
            onChange={(e) => setDiretor(e.target.value)}
            required
          >
            <option value="">Selecione um diretor</option>
            {diretores.map((dir) => (
              <option key={dir._id} value={dir._id}>
                {dir.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row button-row">
          <button type="submit">Salvar Alterações</button>
          <button type="button" className="cancel-btn" onClick={() => navigate("/filmes")}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FilmeEdit;