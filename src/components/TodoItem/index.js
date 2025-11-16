import './index.css'

const TodoItem = props => {
  const {todo, deleteUser} = props
  const {id, title} = todo
  const onDelete = () => {
    deleteUser(id)
  }
  return (
    <div className="todo-item">
      <h1 className="title-heading">{title}</h1>
      <div className="btn-container">
        <button className="delete" type="button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
