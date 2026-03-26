export const fetchTodos = () => (dispatch) => {
  fetch("http://localhost:3005/todos")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "SET_TODOS", payload: data }))
}

export const addTodo = (title) => (dispatch) => {
  fetch("http://localhost:3005/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  })
      .then((res) => res.json())
      .then((todo) => dispatch({ type: "ADD_TODO", payload: todo }))
}

export const updateTodo = (id, title) => (dispatch) => {
  fetch(`http://localhost:3005/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  })
      .then((res) => res.json())
      .then((todo) => dispatch({ type: "UPDATE_TODO", payload: todo }))
}

export const deleteTodo = (id) => (dispatch) => {
  fetch(`http://localhost:3005/todos/${id}`, {
    method: "DELETE",
  }).then(() => dispatch({ type: "DELETE_TODO", payload: id }))
}