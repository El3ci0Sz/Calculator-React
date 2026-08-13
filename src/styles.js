import styled from "styled-components";

// background-color: #1a1a1a;
export const Container = styled.div`
  width: 100%;
  height: 100vh;
  background-color: #636670;

  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Content = styled.div`
  background-color: #2a2a2a;
  width: 320px;
  border-radius: 24px;
  padding: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
`;

export const ButtonsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2px;
  margin-top: 16px;
`;
