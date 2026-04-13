import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

const History = () => {
  const { history } = useContext(CounterContext);

  return (
    <ul>
      {history.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};

export default History;