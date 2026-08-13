import { useReducer } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import { Content, Container, ButtonsGrid } from "./styles";
import {
  calculatorReducer,
  initialState,
} from "./components/utils/calculatorLogic";

const App = () => {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);

  return (
    <Container className="App">
      <Content>
        <Input value={state.currentNumber} />
        <ButtonsGrid>
          <Button
            label="0"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "0" })}
          />
          <Button
            label="x"
            variant="operator"
            onClick={() => dispatch({ type: "OPERATOR", payload: "x" })}
          />
          <Button
            label="/"
            variant="operator"
            onClick={() => dispatch({ type: "OPERATOR", payload: "/" })}
          />
          <Button
            label="C"
            variant="clear"
            onClick={() => dispatch({ type: "CLEAR" })}
          />

          <Button
            label="7"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "7" })}
          />
          <Button
            label="8"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "8" })}
          />
          <Button
            label="9"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "9" })}
          />
          <Button
            label="-"
            variant="operator"
            onClick={() => dispatch({ type: "OPERATOR", payload: "-" })}
          />

          <Button
            label="4"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "4" })}
          />
          <Button
            label="5"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "5" })}
          />
          <Button
            label="6"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "6" })}
          />
          <Button
            label="+"
            variant="operator"
            onClick={() => dispatch({ type: "OPERATOR", payload: "+" })}
          />

          <Button
            label="1"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "1" })}
          />
          <Button
            label="2"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "2" })}
          />
          <Button
            label="3"
            variant="number"
            onClick={() => dispatch({ type: "DIGIT", payload: "3" })}
          />
          <Button
            label="="
            variant="equals"
            onClick={() => dispatch({ type: "EQUALS" })}
          />
        </ButtonsGrid>
      </Content>
    </Container>
  );
};

export default App;
