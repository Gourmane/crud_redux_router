import { combineReducers } from 'redux'
import { ADD_USER, UPDATE_USER, DELETE_USER } from './actions.js'

const initialUsers = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
]

const usersReducer = (state = initialUsers, action) => {
  switch (action.type) {
    case ADD_USER:
      return [...state, action.payload]
    case UPDATE_USER:
      return state.map((user) =>
        user.id === action.payload.id ? action.payload : user,
      )
    case DELETE_USER:
      return state.filter((user) => user.id !== action.payload)
    default:
      return state
  }
}

const rootReducer = combineReducers({
  usersState: usersReducer,
})

export default rootReducer
