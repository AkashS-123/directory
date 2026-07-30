import { useMemo, useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import EmployeeTable from './components/EmployeeTable'
import EmployeeForm from './components/EmployeeForm'
import SearchBar from './components/SearchBar'
import ConfirmDialog from './components/ConfirmDialog'
import Toast from './components/Toast'
import './App.css'

const SEED_DATA = [
  { id: 1, name: 'John Doe', email: 'john@example.com', department: 'Engineering', role: 'React Developer' },
  { id: 2, name: 'Amara Okafor', email: 'amara@example.com', department: 'Design', role: 'Product Designer' },
  { id: 3, name: 'Priya Sharma', email: 'priya@example.com', department: 'Sales', role: 'Account Executive' },
]

export default function App() {
  const [employees, setEmployees] = useLocalStorage('roster.employees', SEED_DATA)
  const [nextId, setNextId] = useLocalStorage('roster.nextId', SEED_DATA.length + 1)

  const [formOpen, setFormOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return employees
    return employees.filter((emp) =>
      [emp.name, emp.email, emp.department, emp.role].some((field) =>
        field.toLowerCase().includes(q),
      ),
    )
  }, [employees, search])

  function showToast(message, type = 'success') {
    setToast({ message, type, key: Date.now() })
  }

  function openAddForm() {
    setEditingEmployee(null)
    setFormOpen(true)
  }

  function openEditForm(employee) {
    setEditingEmployee(employee)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingEmployee(null)
  }

  function handleSubmit(values) {
    const isDuplicate = employees.some(
      (emp) =>
        emp.email.toLowerCase() === values.email.toLowerCase() &&
        emp.id !== editingEmployee?.id,
    )
    if (isDuplicate) {
      showToast('That email address is already on the roster.', 'error')
      return
    }

    if (editingEmployee) {
      setEmployees((list) =>
        list.map((emp) => (emp.id === editingEmployee.id ? { ...emp, ...values } : emp)),
      )
      showToast(`Updated ${values.name}.`)
    } else {
      setEmployees((list) => [...list, { id: nextId, ...values }])
      setNextId((n) => n + 1)
      showToast(`Added ${values.name} to the roster.`)
    }
    closeForm()
  }

  function requestDelete(employee) {
    setDeleteTarget(employee)
  }

  function confirmDelete() {
    setEmployees((list) => list.filter((emp) => emp.id !== deleteTarget.id))
    showToast(`Removed ${deleteTarget.name} from the roster.`)
    setDeleteTarget(null)
  }

  return (
    <div className="page">
      <header className="masthead">
        <div className="masthead__title">
          <p className="masthead__eyebrow">Personnel Directory · Est. today</p>
          <h1>The Roster</h1>
          <p className="masthead__sub">
            Every employee record, kept current, kept simple.
          </p>
        </div>
        <button className="btn btn--primary btn--add" onClick={openAddForm}>
          + Add employee
        </button>
      </header>

      <main className="content">
        <div className="content__toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            resultCount={filtered.length}
            totalCount={employees.length}
          />
          <span className="record-count">
            {employees.length} {employees.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        <EmployeeTable
          employees={filtered}
          onEdit={openEditForm}
          onDeleteRequest={requestDelete}
          hasAnyRecords={employees.length > 0}
        />
      </main>

      <EmployeeForm
        open={formOpen}
        editingEmployee={editingEmployee}
        onCancel={closeForm}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        employee={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}
