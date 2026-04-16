import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import FilmeList from "./pages/FilmeList";
import FilmeCreate from "./pages/FilmeCreate";
import FilmeEdit from "./pages/FilmeEdit";

import DiretorList from "./pages/DiretorList";
import DiretorCreate from "./pages/DiretorCreate";
import DiretorEdit from "./pages/DiretorEdit";

import AtorList from "./pages/AtorList";
import AtorCreate from "./pages/AtorCreate";
import AtorEdit from "./pages/AtorEdit";

import "./App.css";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2>CineGestão</h2>
        <ul>
          <li><Link to="/filmes">Filmes</Link></li>
          <li><Link to="/filmes/create">Novo Filme</Link></li>
          <li><Link to="/diretores">Diretores</Link></li>
          <li><Link to="/diretores/create">Novo Diretor</Link></li>
          <li><Link to="/atores">Atores</Link></li>
          <li><Link to="/atores/create">Novo Ator</Link></li>
        </ul>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/filmes" element={<FilmeList />} />
          <Route path="/filmes/create" element={<FilmeCreate />} />
          <Route path="/filmes/edit/:id" element={<FilmeEdit />} />

          <Route path="/diretores" element={<DiretorList />} />
          <Route path="/diretores/create" element={<DiretorCreate />} />
          <Route path="/diretores/edit/:id" element={<DiretorEdit />} />

          <Route path="/atores" element={<AtorList />} />
          <Route path="/atores/create" element={<AtorCreate />} />
          <Route path="/atores/edit/:id" element={<AtorEdit />} />

          <Route path="/" element={<FilmeList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;