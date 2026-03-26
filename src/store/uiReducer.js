const initialState = {
  inputText: "",
  error: "",
  editingTodoId: null,
  editingText: "",
  isSorting: false,
}

export const uiReducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_INPUT":
      return { ...state, inputText: action.payload }

    case "SET_ERROR":
      return { ...state, error: action.payload }

    case "START_EDIT":
      return {
        ...state,
        editingTodoId: action.payload.id,
        editingText: action.payload.title,
      }

    case "SET_EDIT_TEXT":
      return { ...state, editingText: action.payload }

    case "STOP_EDIT":
      return { ...state, editingTodoId: null, editingText: "" }

    case "TOGGLE_SORT":
      return { ...state, isSorting: !state.isSorting }

    default:
      return state
  }
}