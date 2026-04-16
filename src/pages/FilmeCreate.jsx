import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/form.css";

function FilmeCreate() {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const [diretor, setDiretor] = useState("");

  const [diretores, setDiretores] = useState([]);

  useEffect(() => {
    const fetchDiretores = async () => {
      try {
        const response = await api.get("/diretores");
        setDiretores(response.data);
      } catch (error) {
        console.error("Erro ao buscar diretores:", error);
      }
    };

    fetchDiretores();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/filmes", {
        titulo,
        genero,
        ano: Number(ano), 
        diretor, 
      });

      setTitulo("");
      setGenero("");
      setAno("");
      setDiretor("");
      alert("Filme cadastrado com sucesso!");

    } catch (error) {
      console.error("Erro:", error.response?.data || error.message);
      alert("Erro ao cadastrar filme. Verifique se selecionou um diretor.");
    }
  };

  return (
    <div className="create-container">
      <h2>Cadastrar Novo Filme</h2>

      <form className="create-form" onSubmit={handleSubmit}>

        <div className="form-row">
          <label>Título do Filme</label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Interestelar"
            required
          />
        </div>

        <div className="form-row">
          <label>Gênero</label>
          <input
            type="text"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            placeholder="Ex: Ficção Científica"
            required
          />
        </div>

        <div className="form-row">
          <label>Ano de Lançamento</label>
          <input
            type="number"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
            placeholder="Ex: 2014"
            required
          />
        </div>

        <div className="form-row">
          <label>Diretor (Dependência)</label>
          <select
            value={diretor}
            onChange={(e) => setDiretor(e.target.value)}
            required
          >
            <option value="">Selecione um diretor</option>
            {diretores.map((dir) => (
              <option key={dir._id} value={dir._id}>
                {dir.nome} ({dir.nacionalidade})
              </option>
            ))}
          </select>
        </div>

        <div className="form-row button-row">
          <button type="submit">Cadastrar Filme</button>
        </div>

      </form>
    </div>
  );
}

export default FilmeCreate;