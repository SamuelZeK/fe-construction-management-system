import "./Login.css";
import logo from "../../assets/yellow-hat.png";

function Login() {
  const backendAPI = import.meta.env.VITE_BACKEND_API;

  return (
    <div id="login">
      <h1>
        <img src={logo} />
        <span>Constr Mgmt</span>
      </h1>
      <h2> Log In</h2>
      <form className="login-fields">
        <div className="login-field">
          <label htmlFor="email">Email:</label>
          <br />
          <input id="email" />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password:</label>
          <br />
          <input id="password" />
        </div>
        <div className="error"></div>
      </form>
    </div>
  );
}
export default Login;
