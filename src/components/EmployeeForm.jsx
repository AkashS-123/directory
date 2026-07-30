import { useEffect, useState } from 'react'

const DEPARTMENTS = ['Engineering', 'Design', 'Sales', 'HR', 'Operations']

const EMPTY_FORM = { name: '', email: '', department: '', role: '' }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function EmployeeForm({ open, editingEmployee, onCancel, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingEmployee) {
      setForm({
        name: editingEmployee.name,
        email: editingEmployee.email,
        department: editingEmployee.department,
        role: editingEmployee.role,
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [editingEmployee, open])

  if (!open) return null

  function validate(values) {
    const next = {}
    if (!values.name.trim()) next.name = 'Enter a full name.'
    if (!values.email.trim()) {
      next.email = 'Enter an email address.'
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = 'That email address looks incomplete.'
    }
    if (!values.department) next.department = 'Choose a department.'
    if (!values.role.trim()) next.role = 'Enter a role or title.'
    return next
  }

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department,
      role: form.role.trim(),
    })
  }

  return (
    <div className="dialog-overlay" onClick={onCancel}>
      <div className="dialog-card dialog-card--form" onClick={(e) => e.stopPropagation()}>
        <p className="dialog-eyebrow">{editingEmployee ? 'Edit entry' : 'New entry'}</p>
        <h3>{editingEmployee ? `Update ${editingEmployee.name}` : 'Add someone to the roster'}</h3>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              placeholder="Jordan Ade"
            />
            {errors.name && (
              <span className="field__error" id="name-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              placeholder="jordan@company.com"
            />
            {errors.email && (
              <span className="field__error" id="email-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="department">Department</label>
              <select
                id="department"
                value={form.department}
                onChange={(e) => handleChange('department', e.target.value)}
                aria-invalid={Boolean(errors.department)}
                aria-describedby={errors.department ? 'department-error' : undefined}
              >
                <option value="">Select…</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.department && (
                <span className="field__error" id="department-error">
                  {errors.department}
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="role">Role / title</label>
              <input
                id="role"
                type="text"
                value={form.role}
                onChange={(e) => handleChange('role', e.target.value)}
                aria-invalid={Boolean(errors.role)}
                aria-describedby={errors.role ? 'role-error' : undefined}
                placeholder="React Developer"
              />
              {errors.role && (
                <span className="field__error" id="role-error">
                  {errors.role}
                </span>
              )}
            </div>
          </div>

          <div className="dialog-actions">
            <button type="button" className="btn btn--ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {editingEmployee ? 'Save changes' : 'Add to roster'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export { DEPARTMENTS }
