import "../styles/Input.css";

const Input = ({ style, ...props }) => {
  return <input className="custom-input" style={style} {...props} />;
};

export default Input;
