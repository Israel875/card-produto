import { useState } from "react"
import { CardContainer, TrueFalseButton } from "./CardProduto.styles";

function CardProduto({ nome, preco}) {

    const [adicionado, setAdicionado] = useState(false)

    const adicionar = () => {
        setAdicionado(true);
    }

    return (
        <CardContainer>
            <h2>{nome}</h2>
            <p>{preco}</p>
            <TrueFalseButton
            $adicionado={adicionado}
            onClick={() => setAdicionado((prev) => !prev)}
            >
            {adicionado ? "Adicionado" : "Adicionar"}
            </TrueFalseButton>   
        </CardContainer>
    );
}

export default CardProduto;