const Button = ({ label, onClick, disabled }) => {
  return (
    <button
      className={`pa2 mh2 ba br2 ${disabled ? "gray bg-light-gray" : "pointer"}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default Button;
