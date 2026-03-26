import { createStore, combineReducers, applyMiddleware } from "redux"
import { thunk } from "redux-thunk"
import { todosReducer } from "./todosReducer.js"
import { uiReducer } from "./uiReducer"

const rootReducer = combineReducers({
  todos: todosReducer,
  ui: uiReducer,
})

export const store = createStore(rootReducer, applyMiddleware(thunk))