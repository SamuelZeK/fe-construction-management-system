import "./Login.css";
import logo from "../../assets/yellow-hat.png";
import hidePassword from "../../assets/hidden.png";
import showPassword from "../../assets/visible.png";
import { useState } from "react";
import useStoreContext from "../../hooks/useStoreContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const backendAPI = import.meta.env.VITE_BACKEND_API;
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [passwordShown, setPasswordShown] = useState(false);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { login } = useStoreContext();

  const onClickPasswordIcon = () =>
    setPasswordShown((passwordShown) => !passwordShown);
  const onChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    // navigate("/", { replace: true });
    e.preventDefault();
    console.log("before log in");
    console.log(data.password);
    const response = await login(data);
    if (response.success) {
      navigate("/", { replace: true });
    } else {
      console.log("from login", response);
      setError(response.message);
    }
    console.log("before return from onsubmit", response);
  };
  return (
    <div id="login">
      <h1>
        <img src={logo} />
        <span>Constr Mgmt</span>
      </h1>
      <h2> Log In</h2>
      <form onSubmit={onSubmit} className="login-fields">
        <div className="login-field">
          <label htmlFor="email">Email:</label>
          <br />
          <input
            type="email"
            id="email"
            name="email"
            value={data.email}
            onChange={onChange}
            required
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password:</label>
          <br />
          <input
            type={passwordShown ? "text" : "password"}
            id="password"
            name="password"
            value={data.password}
            onChange={onChange}
            required
          />
          <img
            className="password-icon"
            src={passwordShown ? showPassword : hidePassword}
            onClick={onClickPasswordIcon}
          />
        </div>
        <div className="login-field">
          <input
            type="submit"
            // id="password"
            // name="password"
            value="Submit"
            // onChange={onChange}
          />
        </div>
        <div className="error">{error && error}</div>
      </form>
    </div>
  );
}
export default Login;
