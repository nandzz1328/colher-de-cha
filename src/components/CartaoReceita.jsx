function CartaoReceita({ receita }) {
  return (
    <div className="cartao">
      <img src={receita.imagem} alt={receita.nome} />

      <div className="conteudo-cartao">
        <span>{receita.categoria}</span>

        <h3>{receita.nome}</h3>

        <div className="estrelas">
          {receita.nota === 5 ? "★★★★★" : "★★★★☆"}
          <small>{receita.nota}/5</small>
        </div>

        <p>{receita.tempo}</p>

        <strong>Ingredientes:</strong>

        <ul>
          {receita.ingredientes.map((ingrediente) => (
            <li key={ingrediente}>{ingrediente}</li>
          ))}
        </ul>

        <div className="preparo">
          <strong>Modo de preparo:</strong>
          <p>{receita.preparo}</p>
        </div>
      </div>
    </div>
  );
}

export default CartaoReceita;