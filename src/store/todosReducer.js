const initialState = {
  todos: [],
  loading: false,
  error: null,
}

export const todosReducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_TODOS":
      return { ...state, todos: action.payload }

    case "ADD_TODO":
      return { ...state, todos: [...state.todos, action.payload] }

    case "UPDATE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
            todo.id === action.payload.id ? action.payload : t
        ),
      }

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      }

    case "SORT_TODOS":
      return {
        ...state,
        todos: [...state.todos].sort((a, b) =>
            action.payload
                ? a.title.localeCompare(b.title, "ru")
                : b.title.localeCompare(a.title, "ru")
        ),
      }

    default:
      return state
  }
}