import { useState } from "react";
import swal from "sweetalert";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginHandler = () => {
    if (username.length < 6) {
      swal({
        title: "Username Error",
        text: "The username length must be longer than 6 characters!",
        icon: "error",
      });
    } else if (password.length < 8) {
      swal({
        title: "Password Error",
        text: "The password length must be longer than 8 chracters!",
        icon: "error",
      });
    } else {
      swal({
        title: "Welcome to Astra",
        icon: "success",
        timer: 2000
      });
    }
  };

  return (
    <div className="scene">
      <div className="background-lights">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="login-shell">
        <div className="light-sweep"></div>

        <div className="login-panel">
          <div className="top-mark">
            <div className="mark-ring">
              <img
                src="public\images\diamond.png"
                alt="diamond picture"
                className="mark-icon"
              />
            </div>
          </div>

          <div className="content">
            <p className="eyebrow">Astra Access</p>
            <h1>User Login</h1>
            <p className="subtitle">
              Enter your credentials to continue into the premium space.
            </p>

            <form className="form">
              <div className="field">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="sina-script"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </div>

              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="12345678"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>

              <div className="meta-row">
                <a href="/">Forgot password?</a>
              </div>

              <button
                className="submit-btn"
                type="submit"
                onClick={(event) => {
                  event.preventDefault();
                  loginHandler();
                }}
              >
                Enter the Experience
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
