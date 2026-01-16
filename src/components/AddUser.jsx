import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { addUser } from '../redux/actions.js'

function AddUser() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const users = useSelector((state) => state.usersState)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedEmail) {
      return
    }

    const maxId = users.length
      ? Math.max(...users.map((user) => user.id))
      : 0

    const newUser = {
      id: maxId + 1,
      name: trimmedName,
      email: trimmedEmail,
    }

    dispatch(addUser(newUser))
    navigate('/')
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Ajouter un utilisateur</h2>
        <Link className="link" to="/">
          Retour a la liste
        </Link>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label className="form-field">
          Nom
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Nom"
          />
        </label>

        <label className="form-field">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
          />
        </label>

        <button className="btn primary" type="submit">
          Enregistrer
        </button>
      </form>
    </section>
  )
}

export default AddUser
