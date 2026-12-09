function CartaoReceita({ receita }) {
  const baseUrl = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL.slice(0, -1)
    : import.meta.env.BASE_URL;

  const urlImagem = receita.imagem.startsWith("http")
    ? receita.imagem
    : receita.imagem.startsWith("/")
      ? `${baseUrl}${receita.imagem}`
      : `${import.meta.env.BASE_URL}${receita.imagem}`;

  return (
    <div className="cartao">
      <img
        src={urlImagem}
        alt={receita.nome}
        onError={(evento) => {
          evento.currentTarget.style.display = "none";
        }}
      />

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
