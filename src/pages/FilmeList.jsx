import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function FilmeList() {
  const [filmes, setFilmes] = useState([]);
  const [busca, setBusca] = useState("");
  const fetchFilmes = async () => {
    try {
      const response = await api.get("/filmes");
      setFilmes(response.data);
    } catch (error) {
      console.error("Erro ao buscar filmes:", error);
    }
  };

  useEffect(() => {
    fetchFilmes();
  }, []);

  const deleteFilme = async (id) => {
    const confirmDelete = window.confirm("Deseja realmente excluir este filme?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/filmes/${id}`);
      fetchFilmes();
      alert("Filme removido com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir:", error);
      alert("Erro ao excluir filme.");
    }
  };

  const filmesFiltrados = filmes.filter((filme) =>
    filme.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Catálogo de Filmes</h1>

      <div className="search-container" style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Pesquisar filme por título..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="search-input"
          style={{
            padding: "10px",
            width: "100%",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px"
          }}
        />
      </div>

      {filmesFiltrados.length === 0 && (
        <p>Nenhum filme encontrado para "{busca}".</p>
      )}

      <div className="list-grid">
        {filmesFiltrados.map((filme) => (
          <div className="card" key={filme._id}>
            <div>
              <h3>{filme.titulo}</h3>
              <p><strong>Gênero:</strong> {filme.genero}</p>
              <p><strong>Ano:</strong> {filme.ano}</p>

              {filme.diretor ? (
                <div className="relacionamento-info">
                  <p><strong>Diretor:</strong> {filme.diretor.nome}</p>
                  <small>({filme.diretor.nacionalidade})</small>
                </div>
              ) : (
                <p><em>Diretor não informado</em></p>
              )}
            </div>

            <div className="actions">
              <Link to={`/filmes/edit/${filme._id}`}>
                <button className="edit-btn">Editar</button>
              </Link>

              <button
                className="delete-btn"
                onClick={() => deleteFilme(filme._id)}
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

export default FilmeList;