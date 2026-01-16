import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { updateUser } from '../redux/actions.js'

function EditUser() {
  const { id } = useParams()
  const numericId = Number(id)
  const user = useSelector((state) =>
    state.usersState.find((item) => item.id === numericId),
  )
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
    }
  }, [user])

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedEmail || !user) {
      return
    }

    dispatch(
      updateUser({
        id: user.id,
        name: trimmedName,
        email: trimmedEmail,
      }),
    )
    navigate('/')
  }

  if (!user) {
    return (
      <section className="card">
        <div className="card-header">
          <h2>Utilisateur introuvable</h2>
          <Link className="link" to="/">
            Retour a la liste
          </Link>
        </div>
        <p>Impossible de trouver cet utilisateur.</p>
      </section>
    )
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Modifier un utilisateur</h2>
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

export default EditUser
