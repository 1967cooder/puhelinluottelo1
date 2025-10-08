const Input = (props) => {
    return (
      <input type="text" onChange={props.onChange} value={props.value}></input>
    );
  };
  export default Input;