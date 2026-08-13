export const calculate = (a, b, op) => {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "x":
      return a * b;
    case "/":
      return b !== 0 ? a / b : NaN;
    default:
      return b;
  }
};

export const initialState = {
  currentNumber: "0",
  firstNumber: null,
  operator: null,
};

export function calculatorReducer(state, action) {
  switch (action.type) {
    case "DIGIT": {
      const digit = action.payload;
      return {
        ...state,
        currentNumber:
          state.currentNumber === "0" ? digit : state.currentNumber + digit,
      };
    }

    case "OPERATOR": {
      if (state.operator && state.firstNumber !== null) {
        const result = calculate(
          Number(state.firstNumber),
          Number(state.currentNumber),
          state.operator,
        );
        return {
          currentNumber: "0",
          firstNumber: String(result),
          operator: action.payload,
        };
      }
      return {
        ...state,
        firstNumber: state.currentNumber,
        currentNumber: "0",
        operator: action.payload,
      };
    }
    case "EQUALS": {
      if (state.operator === null) return state;
      const result = calculate(
        Number(state.firstNumber),
        Number(state.currentNumber),
        state.operator,
      );
      return {
        currentNumber: String(result),
        firstNumber: null,
        operator: null,
      };
    }
    case "CLEAR": {
      return initialState;
    }
    default:
      return state;
  }
}
