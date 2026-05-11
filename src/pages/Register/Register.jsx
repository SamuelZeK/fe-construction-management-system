import "./Register.css";
import logo from "../../assets/yellow-hat.png";

function Register() {
  const backendAPI = import.meta.env.VITE_BACKEND_API;

  return (
    <div id="register">
      <h1>
        <img src={logo} />
        <span>Constr Mgmt</span>
      </h1>
      <h2> Log In</h2>
      <div className="register-fields">
        <div className="register-field">
          <label htmlFor="email">Email:</label>
          <br />
          <input id="email" />
        </div>
        <div className="register-field">
          <label htmlFor="password">Password:</label>
          <br />
          <input id="password" />
        </div>
        <div className="error"></div>
      </div>
    </div>
  );
}
export default Register;
