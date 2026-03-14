import styled from "styled-components"

const Card = styled.div`
  background: white;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
`

const Imagem = styled.img`
  width: 100%;
`

const Preco = styled.p`
  color: #551a09;
  font-weight: bold;
`

const Botao = styled.button`
  padding: 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  background-color: ${(props) =>
    props.adicionado ? "#198754" : "#6c757d"};

  color: white;
`

function CardProduto({ nome, preco, imagem, adicionado }) {
  return (
    <Card>
      <Imagem src={imagem} alt={nome} />
      <h3>{nome}</h3>
      <Preco>{preco}</Preco>

      <Botao adicionado={adicionado}>
        Adicionar ao carrinho
      </Botao>
    </Card>
  )
}

export default CardProduto