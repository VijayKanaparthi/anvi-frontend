import React from "react"
import "./Login.css"

class Login extends React.Component {
  state = {
    username: "vijay",
    password: "123",
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value })
  }

  handleSubmit = (e) => {
    e.preventDefault()
    const { username, password } = this.state
    if (username === "vijay" && password === "123") {
      this.props.history.push("/home")
    }
    // TODO: Add login logic (API call, validation, etc.)
  }

  render() {
    const { username, password } = this.state

    return (
      <div className="login-container">
        <form className="login-form" onSubmit={this.handleSubmit}>
          <h2 className="login-title">Login</h2>
          <input
            type="text"
            name="username"
            value={username}
            placeholder="Enter Username"
            onChange={this.handleChange}
            className="login-input"
            required
          />
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Enter Password"
            onChange={this.handleChange}
            className="login-input"
            required
          />
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    )
  }
}

export default Login
