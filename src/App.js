import Todo from "./Components/Todo/Todo"
import "./App.css"
import { Route, Switch } from "react-router-dom/cjs/react-router-dom.min"
import Login from "./Components/Login/Login"

function App() {
  return (
    <Switch>
      <Route exact path="/" component={Login} />
      <Route exact path="/home" component={Todo} />
    </Switch>
  )
}

export default App
