import styled from "styled-components";

const variantColors = {
  number: "#4f4c4c",
  operator: "#ff9500",
  equals: "#fa9b15",
  clear: "#8b898a",
};

export const ButtonContainer = styled.button`
  width: 100%;
  aspect-ratio: 1;
  border: none;
  border-radius: 13%;
  padding: 20px;
  background-color: ${(props) => variantColors[props.$variant] || "#3a3a3a"};
  color: ${(props) => (props.$variant === "clear" ? "#1a1a1a" : "white")};
  font-size: 22px;
  font-weight: 600;
  flex: 1;
  font-family: "Roboto Mono", monospace;
  cursor: pointer;
  transition:
    opacity 0.15s ease,
    transform 0.1s ease;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    transform: scale(0.95);
  }
`;
