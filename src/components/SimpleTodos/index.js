import {Component} from 'react'

import './index.css'

import TodoItem from '../TodoItem/index'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

class SimpleTodos extends Component {
  state = {
    todoList: initialTodosList,
  }

  deleteUser = id => {
    const {todoList} = this.state
    console.log(id)
    const filteredTodo = todoList.filter(each => each.id !== id)
    this.setState({todoList: filteredTodo})
  }

  render() {
    const {todoList} = this.state
    return (
      <div className="todos-container-bg">
        <div className="todos-card">
          <h1 className="todos-heading">Simple Todos</h1>
          {todoList.map(eachTodo => (
            <TodoItem
              todo={eachTodo}
              key={eachTodo.id}
              deleteUser={this.deleteUser}
            />
          ))}
        </div>
      </div>
    )
  }
}

export default SimpleTodos
