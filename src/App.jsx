import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Button from "./components/Button";
import Names from "./components/Names";
import Input from "./components/Input";

const App = () => {
  const [inputText, setinputText] = useState("");
  const [inputNumber, setinputNumber] = useState("");
  const [entries, setEntries] = useState([
    { name: "Arto Hellas", number: "040-123456" },
  ]);

  function onChange(event) {
    setinputText(event.target.value);
  }

  function onChangeNumber(event) {
    setinputNumber(event.target.value);
  }

  function add() {
    setEntries([...entries, { name: inputText, number: inputNumber }]);
  }

  function clear() {
    setinputText("");
    setinputNumber("");
  }

  function handleOnClick(event) {
    event.preventDefault();

    if (entries.find((p) => p.name === inputText)) {
      window.alert(`${inputText} is already added to phonebook`);
      return false;
    }
    add();
    clear();
  }

  return (
    <>
      <Header headerText="Phonebook" />
      <p>Search</p>
      <Input />
      <Header headerText="Add New" />
      <p>Name:</p>
      <Input type="text" onChange={onChange} value={inputText} />
      <p>Number:</p>
      <Input type="text" onChange={onChangeNumber} value={inputNumber} /> <br />
      <Button onClick={handleOnClick} buttonName="add" />
      <Header headerText="Numbers" />
      {entries.map((entry, index) => (
        <Names key={index} name={`${entry.name} : ${entry.number}`} />
      ))}
    </>
  );
};

export default App;
