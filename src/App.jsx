import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import UserList from './components/UserList.jsx'
import AddUser from './components/AddUser.jsx'
import EditUser from './components/EditUser.jsx'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Gestion des utilisateurs</h1>
        <p>CRUD React + Redux (classic)</p>
      </header>

      <main className="app-content">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/add" element={<AddUser />} />
          <Route path="/edit/:id" element={<EditUser />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
