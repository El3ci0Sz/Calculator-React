// Posso retirar o import pois o react 17 ja não exige mais
// Coloco um nome no componente
// Desestruturazição = colocar entre chaves, props
// Receber props de algum lugar
import { ButtonContainer } from "./styles";

export default function Button({ label, variant, onClick }) {
  return (
    <ButtonContainer $variant={variant} onClick={onClick}>
      {label}
    </ButtonContainer>
  );
}
