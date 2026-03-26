import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "./store/actions/todosActions.js"

import styles from "./app.module.css"

function App() {
  const dispatch = useDispatch()

  const { todos } = useSelector((state) => state.todos)
  const ui = useSelector((state) => state.ui)

  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  const handleAdd = (e) => {
    e.preventDefault()

    if (!ui.inputText) {
      dispatch({ type: "SET_ERROR", payload: "Введите текст" })
      return
    }

    dispatch(addTodo(ui.inputText))
    dispatch({ type: "SET_INPUT", payload: "" })
  }

  return (
      <div className={styles.container}>
        {ui.error && <div>{ui.error}</div>}

        <form className={styles.form} onSubmit={handleAdd}>
          <input
              className={styles.field}
              value={ui.inputText}
              onChange={(e) =>
                  dispatch({ type: "SET_INPUT", payload: e.target.value })
              }
          />
          <button className={styles.addBtn}>Добавить</button>
        </form>

        <ul>
          {todos.map((t) => (
              <li className={styles.listItem} key={t.id}>
                {ui.editingTodoId === t.id ? (
                    <>
                      <input
                          value={ui.editingText}
                          onChange={(e) =>
                              dispatch({
                                type: "SET_EDIT_TEXT",
                                payload: e.target.value,
                              })
                          }

                      />
                      <button
                          className={styles.editBtn}
                          onClick={() => {
                            dispatch(updateTodo(t.id, ui.editingText))
                            dispatch({ type: "STOP_EDIT" })
                          }}
                      >
                        💾
                      </button>
                    </>
                ) : (
                    <>

                      {t.title}
                      <div className={styles.buttonsContainer}>
                      <button className={styles.editBtn}
                          onClick={() =>
                              dispatch({
                                type: "START_EDIT",
                                payload: t,
                              })
                          }
                      >
                      </button>
                      <button className={styles.deleteBtn} onClick={() => dispatch(deleteTodo(t.id))}>
                        X
                      </button>
                      </div>
                    </>
                )}
              </li>
          ))}
        </ul>
      </div>
  )
}

export default App
