function Button() {
  const shoot = () => {
    alert("Garage opened!");
  }

  return (
    <button onClick={shoot}>Take me to my Garage</button>
  );
}
export default Button;