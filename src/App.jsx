import "./App.css";

function App() {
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
              <img src="public\images\diamond.png" alt="diamond picture" className="mark-icon" />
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
                <input type="email" placeholder="name@domain.com" />
              </div>

              <div className="field">
                <label>Password</label>
                <input type="password" placeholder="••••••••" />
              </div>

              <div className="meta-row">
                <a href="/">Forgot password?</a>
              </div>

              <button className="submit-btn" type="submit">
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
