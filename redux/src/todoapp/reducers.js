import { ADD_TODO, DELETE_TODO, TOGGLE_TODO } from "./actionTypes"

const initialState = {
    todos: []
}

let nextID = 1

export function todoReducer(state = initialState, action) {
    switch(action.type) {
        case ADD_TODO:
            return {
                todos: [
                    ...state.todos,
                    {id: nextID++, text: action.payload, completed: false}
                ]
            }

        case TOGGLE_TODO:
            return {
                todos: state.todos.map(todo => (
                    todo.id == action.payload
                    ? {...todo, completed: !todo.completed}
                    : todo
                ))
            }

        case DELETE_TODO:
            return {
                todos: state.todos.filter(todo => todo.id !== action.payload)
            }

        default:
            return state
    }
}