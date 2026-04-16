import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function DiretorList() {
  const [diretores, setDiretores] = useState([]);

  const fetchDiretores = async () => {
    try {
      const response = await api.get("/diretores");
      setDiretores(response.data);
    } catch (error) {
      console.error("Erro ao buscar diretores:", error);
    }
  };

  useEffect(() => {
    fetchDiretores();
  }, []);

  const deleteDiretor = async (id) => {
    if (!window.confirm("Excluir este diretor pode afetar os filmes vinculados a ele. Continuar?")) return;

    try {
      await api.delete(`/diretores/${id}`);
      fetchDiretores();
      alert("Diretor excluído!");
    } catch (error) {
      alert("Erro ao excluir diretor.");
    }
  };

  return (
    <div className="container">
      <h1>Diretores Cadastrados</h1>
      {diretores.length === 0 && <p>Nenhum diretor encontrado.</p>}
      <div className="list-grid">
        {diretores.map((dir) => (
          <div className="card" key={dir._id}>
            <div>
              <h3>{dir.nome}</h3>
              <p><strong>Nacionalidade:</strong> {dir.nacionalidade}</p>
              <p><strong>Idade:</strong> {dir.idade} anos</p>
              <p><strong>Prêmios:</strong> {dir.premios}</p>
            </div>
            <div className="actions">
              <Link to={`/diretores/edit/${dir._id}`}>
                <button className="edit-btn">Editar</button>
              </Link>
              <button className="delete-btn" onClick={() => deleteDiretor(dir._id)}>Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DiretorList;