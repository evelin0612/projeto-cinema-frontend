import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function AtorList() {
  const [atores, setAtores] = useState([]);

  const fetchAtores = async () => {
    try {
      const response = await api.get("/atores");
      setAtores(response.data);
    } catch (error) {
      console.error("Erro ao buscar atores:", error);
    }
  };

  useEffect(() => {
    fetchAtores();
  }, []);

  const deleteAtor = async (id) => {
    if (!window.confirm("Deseja realmente excluir este ator?")) return;
    try {
      await api.delete(`/atores/${id}`);
      fetchAtores();
      alert("Ator removido!");
    } catch (error) {
      alert("Erro ao excluir ator.");
    }
  };

  return (
    <div className="container">
      <h1>Atores Cadastrados</h1>
      {atores.length === 0 && <p>Nenhum ator encontrado.</p>}
      <div className="list-grid">
        {atores.map((ator) => (
          <div className="card" key={ator._id}>
            <div>
              <h3>{ator.nome}</h3>
              <p><strong>Personagem Famoso:</strong> {ator.personagemFrequente}</p>
              <p><strong>Nascimento:</strong> {ator.dataNascimento}</p>
              <p><strong>Cache:</strong> U$ {ator.cacheMedio}</p>
            </div>
            <div className="actions">
              <Link to={`/atores/edit/${ator._id}`}>
                <button className="edit-btn">Editar</button>
              </Link>
              <button className="delete-btn" onClick={() => deleteAtor(ator._id)}>Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AtorList;