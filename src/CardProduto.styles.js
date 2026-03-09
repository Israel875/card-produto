
import styled from "styled-components";


const CardContainer = styled.div`
font-family: Arial, sans-serif;
color: #333;
background-color: white;
display: flex;
align-items: center;
justify-content: center;
border-radius: 8px;
flex-direction: column;
padding: 40px;
width: 300px;
box-shadow: 0px 4px 12px rgba(0,0,0,0.15);
`;

const TrueFalseButton = styled.button`
background-color: ${({ $adicionado }) => ($adicionado ? "#198754" : "#6c757d")};
  color: white;
  border: none;
  padding: 12px 20px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.1s ease;

  &:hover {
    background-color: ${({ $adicionado }) => ($adicionado ? "#198754" : "#6c757d")};
  }

  &:active {
    transform: scale(0.95);
  }
`;
export {TrueFalseButton}
export {CardContainer}
