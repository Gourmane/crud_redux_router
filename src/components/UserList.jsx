import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { deleteUser } from '../redux/actions.js'

function UserList() {
  const users = useSelector((state) => state.usersState)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleDelete = (id) => {
    dispatch(deleteUser(id))
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Liste des utilisateurs</h2>
        <Link className="btn primary" to="/add">
          Ajouter
        </Link>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty">
                  Aucun utilisateur pour le moment.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td className="actions">
                    <button
                      className="btn"
                      type="button"
                      onClick={() => navigate(`/edit/${user.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn danger"
                      type="button"
                      onClick={() => handleDelete(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default UserList
