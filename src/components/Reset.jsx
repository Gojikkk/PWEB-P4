import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

const Reset = () => {
  const { reset } = useContext(CounterContext);
  return <button onClick={reset}>Reset</button>;
};

export default Reset;