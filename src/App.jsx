import { useEffect, useState } from "react";

import Cabecalho from "./components/Cabecalho";
import Destaque from "./components/Destaque";
import BarraPesquisa from "./components/BarraPesquisa";
import ListaReceitas from "./components/ListaReceitas";
import Sobre from "./components/sobre";
import Rodape from "./components/Rodape";

import "./App.css";

function Aplicacao() {
  const [receitas, setReceitas] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("https://nandzz1328.github.io/repositorioframe")
      .then((resposta) => resposta.json())
      .then((dados) => {
        setReceitas(dados);
        setCarregando(false);
      })
      .catch(() => {
        setCarregando(false);
      });
  }, []);

  function pesquisarReceita(texto) {
    setPesquisa(texto);
  }

  const receitasVisiveis = receitas.filter((receita) =>
    receita.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
    receita.categoria.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div className="aplicacao">
      <Cabecalho />

      <main>
        <Destaque />
        <BarraPesquisa pesquisar={pesquisarReceita} />

        {carregando ? (
          <p>Carregando receitas...</p>
        ) : receitas.length === 0 ? (
          <p>Não foi possível carregar as receitas.</p>
        ) : receitasVisiveis.length === 0 ? (
          <p>Nenhuma receita encontrada.</p>
        ) : (
          <ListaReceitas receitas={receitasVisiveis} />
        )}

        <Sobre />
      </main>

      <Rodape />
    </div>
  );
}

export default Aplicacao;
