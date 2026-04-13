import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

const Display = () => {
  const { count } = useContext(CounterContext);
  return <h2>Nilai: {count}</h2>;
};

export default Display;