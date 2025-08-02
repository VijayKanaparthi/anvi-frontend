import { Component } from "react"
import "./Todo.css"

class Todo extends Component {
  state = {
    todos: [],
    taskText: "",
    description: "",
    success: "",
    isEditing: false,
    editId: null,
  }

  componentDidMount() {
    this.getTodos()
  }

  getTodos = async () => {
    // Initially get todos from backend once
    const response = await fetch("http://localhost:5000/todos", {
      method: "GET",
    })
    if (response.ok) {
      const data = await response.json()
      const backendData = data.data.map((each) => ({
        id: each._id,
        name: each.title,
        description: each.description,
      }))
      this.setState({ todos: backendData })
    } else {
      this.setState({ error: "Something Went Wrong..." })
    }
  }

  addTask = (e) => this.setState({ taskText: e.target.value })

  getDesc = (e) => this.setState({ description: e.target.value })

  handleSubmit = async (e) => {
    e.preventDefault()
    const { taskText, description, isEditing, editId } = this.state

    if (isEditing) {
      // Update task
      const response = await fetch(
        `https://anvi-backend-m4p8.onrender.com/update-todo/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title: taskText, description }),
        }
      )

      if (response.ok) {
        const data = await response.json()
        const updatedTodos = this.state.todos.map((todo) =>
          todo.id === editId
            ? {
                ...todo,
                name: data.data.title,
                description: data.data.description,
              }
            : todo
        )
        this.setState({
          todos: updatedTodos,
          taskText: "",
          description: "",
          isEditing: false,
          editId: null,
          success: "Updated Successfully!",
        })
      } else {
        this.setState({ error: "Update Failed" })
      }
    } else {
      // Add new task
      const response = await fetch(
        "https://anvi-backend-m4p8.onrender.com/add-todo",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title: taskText, description }),
        }
      )

      if (response.ok) {
        const data = await response.json()
        const newTodo = {
          id: data.data._id,
          name: data.data.title,
          description: data.data.description,
        }

        this.setState((prevState) => ({
          todos: [...prevState.todos, newTodo],
          taskText: "",
          description: "",
          success: "Added Successfully!",
        }))
      } else {
        this.setState({ error: "Add Failed" })
      }
    }
  }

  removeItem = async (id) => {
    const response = await fetch(
      `https://anvi-backend-m4p8.onrender.com/delete-todo/${id}`,
      {
        method: "DELETE",
      }
    )

    if (response.ok) {
      const updatedList = this.state.todos.filter((each) => each.id !== id)
      this.setState({ todos: updatedList, success: "Deleted Successfully!" })
    } else {
      this.setState({ error: "Failed to delete task" })
    }
  }

  updateItem = (each) => {
    this.setState({
      taskText: each.name,
      description: each.description,
      isEditing: true,
      editId: each.id,
    })
  }

  render() {
    const { taskText, description, todos, isEditing, success } = this.state

    return (
      <div className="main-container">
        <header className="header">
          <h2>Todo-List</h2>
        </header>

        <form className="form-container" onSubmit={this.handleSubmit}>
          <input
            type="text"
            value={taskText}
            className="textInput"
            placeholder="Enter Task"
            onChange={this.addTask}
            required
          />
          <textarea
            rows={10}
            cols={10}
            placeholder="Enter Description..."
            className="description"
            onChange={this.getDesc}
            value={description}
            required
          ></textarea>
          <button className="add-task-button" type="submit">
            {isEditing ? "Update Task" : "Add Task"}
          </button>
          {success && <p className="success">{success}</p>}
        </form>

        <div className="todo-container">
          {todos.map((each) => (
            <div key={each.id} className="todo-list-conatainer">
              <h1>{each.name}</h1>
              <p>{each.description}</p>
              <button
                className="update-button"
                onClick={() => this.updateItem(each)}
              >
                Update
              </button>
              <button
                className="remove-button"
                onClick={() => this.removeItem(each.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export default Todo
