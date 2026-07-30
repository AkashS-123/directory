const TAB_CLASS = {
  Engineering: 'tag--eng',
  Design: 'tag--design',
  Sales: 'tag--sales',
  HR: 'tag--hr',
  Operations: 'tag--ops',
}

function badge(id) {
  return `№ ${String(id).padStart(3, '0')}`
}

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export default function EmployeeTable({ employees, onEdit, onDeleteRequest, hasAnyRecords }) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <h3>{hasAnyRecords ? 'No matches on the roster' : 'The roster is empty'}</h3>
        <p>
          {hasAnyRecords
            ? 'Try a different name, email, department, or role.'
            : 'Add your first employee to start building the directory.'}
        </p>
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table className="roster-table">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Department</th>
            <th scope="col">Role</th>
            <th scope="col" className="col-actions">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="roster-row">
              <td data-label="ID">
                <span className="badge-id">{badge(emp.id)}</span>
              </td>
              <td data-label="Name">
                <div className="name-cell">
                  <span className="avatar" aria-hidden="true">
                    {initials(emp.name)}
                  </span>
                  <span>{emp.name}</span>
                </div>
              </td>
              <td data-label="Email">
                <a className="email-link" href={`mailto:${emp.email}`}>
                  {emp.email}
                </a>
              </td>
              <td data-label="Department">
                <span className={`tag ${TAB_CLASS[emp.department] || 'tag--default'}`}>
                  {emp.department}
                </span>
              </td>
              <td data-label="Role">{emp.role}</td>
              <td data-label="Actions" className="col-actions">
                <div className="row-actions">
                  <button className="icon-btn" onClick={() => onEdit(emp)} aria-label={`Edit ${emp.name}`}>
                    Edit
                  </button>
                  <button
                    className="icon-btn icon-btn--danger"
                    onClick={() => onDeleteRequest(emp)}
                    aria-label={`Delete ${emp.name}`}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
