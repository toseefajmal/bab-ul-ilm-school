
import { useEffect, useState } from 'react'
import {
  FiBookOpen,
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiX,
  FiSave,
  FiUsers,
  FiUser,
  FiBook,
} from 'react-icons/fi'

const CLASS_KEY = 'babUlIlmClasses'
const TEACHER_KEY = 'babUlIlmTeachers'
const STUDENT_KEY = 'babUlIlmStudents'

const emptyForm = {
  className: '',
  teacherId: '',
  subject: '',
}

function Classes() {
  const [classes, setClasses] = useState([])
  const [teachers, setTeachers] = useState([])
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    try {
      const savedClasses = JSON.parse(localStorage.getItem(CLASS_KEY) || '[]')
      const savedTeachers = JSON.parse(localStorage.getItem(TEACHER_KEY) || '[]')
      const savedStudents = JSON.parse(localStorage.getItem(STUDENT_KEY) || '[]')

      setClasses(Array.isArray(savedClasses) ? savedClasses : [])
      setTeachers(Array.isArray(savedTeachers) ? savedTeachers : [])
      setStudents(Array.isArray(savedStudents) ? savedStudents : [])
    } catch {
      setClasses([])
      setTeachers([])
      setStudents([])
    }
  }, [])

  const saveClasses = (updated) => {
    try {
      localStorage.setItem(CLASS_KEY, JSON.stringify(updated))
      setClasses(updated)
    } catch {
      alert('Unable to save class data.')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'teacherId') {
      const selectedTeacher = teachers.find(
        (teacher) => String(teacher.id) === value
      )

      setForm((prev) => ({
        ...prev,
        teacherId: value,
        subject: selectedTeacher?.subject || '',
      }))
      return
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const duplicate = classes.some(
      (item) =>
        item.id !== editingId &&
        item.className.trim().toLowerCase() ===
          form.className.trim().toLowerCase()
    )

    if (duplicate) {
      alert('This class already exists.')
      return
    }

    const classData = {
      className: form.className.trim(),
      teacherId: form.teacherId,
      subject: form.subject,
      id: editingId || Date.now(),
      createdAt: editingId
        ? classes.find((item) => item.id === editingId)?.createdAt
        : new Date().toISOString(),
    }

    if (editingId) {
      saveClasses(
        classes.map((item) =>
          item.id === editingId ? classData : item
        )
      )
    } else {
      saveClasses([...classes, classData])
    }

    resetForm()
  }

  const handleEdit = (item) => {
    setForm({
      className: item.className || '',
      teacherId: item.teacherId ? String(item.teacherId) : '',
      subject: item.subject || '',
    })

    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this class?')) {
      return
    }

    saveClasses(classes.filter((item) => item.id !== id))
  }

  const getTeacher = (id) =>
    teachers.find((teacher) => String(teacher.id) === String(id))

  const getStudentCount = (className) =>
    students.filter(
      (student) =>
        String(student.admissionClass || '').trim().toLowerCase() ===
        String(className).trim().toLowerCase()
    ).length

  const filteredClasses = classes.filter((item) =>
    item.className.toLowerCase().includes(search.toLowerCase()) ||
    (item.subject || '').toLowerCase().includes(search.toLowerCase()) ||
    (getTeacher(item.teacherId)?.teacherName || '')
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100'

  const labelClass = 'mb-2 block text-sm font-semibold text-gray-700'

  return (
    <div className="min-w-0 max-w-full space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Classes Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage classes, class teachers and subjects.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-gray-950 hover:bg-amber-400"
        >
          <FiPlus size={18} />
          Add Class
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <FiBookOpen size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Classes</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {classes.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-green-100 p-3 text-green-600">
              <FiUsers size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Students</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {students.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <FiUser size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Available Teachers</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {teachers.length}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <FiSearch className="shrink-0 text-gray-400" size={20} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search class, teacher or subject..."
          className="w-full min-w-0 bg-transparent text-sm outline-none"
        />
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="font-bold text-gray-800">
                {editingId ? 'Edit Class' : 'Add New Class'}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Add class name and assign its teacher.
              </p>
            </div>

            <button
              onClick={resetForm}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <FiX size={21} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              {/* Class Name */}
              <div>
                <label className={labelClass}>Class Name *</label>
                <div className="relative">
                  <FiBookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    required
                    name="className"
                    value={form.className}
                    onChange={handleChange}
                    placeholder="e.g. Nursery, Class 1"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              {/* Teacher */}
              <div>
                <label className={labelClass}>Class Teacher *</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <select
                    required
                    name="teacherId"
                    value={form.teacherId}
                    onChange={handleChange}
                    className={`${inputClass} pl-10`}
                  >
                    <option value="">Select Class Teacher</option>
                    {teachers.map((teacher) => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.teacherName}
                      </option>
                    ))}
                  </select>
                </div>

                {teachers.length === 0 && (
                  <p className="mt-2 text-xs text-amber-600">
                    Register a teacher first in Teachers Management.
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className={labelClass}>Subject Name</label>
                <div className="relative">
                  <FiBook className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={form.subject}
                    readOnly
                    placeholder="Automatically assigned from teacher"
                    className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10`}
                  />
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  Subject will be taken from the selected teacher's profile.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-gray-950 hover:bg-amber-400"
              >
                <FiSave size={17} />
                {editingId ? 'Update Class' : 'Save Class'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Class Records */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-800">Class Records</h2>
          <p className="mt-1 text-xs text-gray-500">
            All registered classes
          </p>
        </div>

        {filteredClasses.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FiBookOpen className="mx-auto mb-3 text-gray-300" size={42} />
            <h3 className="font-semibold text-gray-700">
              {search ? 'No matching classes found' : 'No classes added yet'}
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              {search
                ? 'Try another search term.'
                : 'Click Add Class to create your first class.'}
            </p>
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Class Name</th>
                  <th className="px-5 py-4">Class Teacher</th>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Students</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredClasses.map((item) => {
                  const teacher = getTeacher(item.teacherId)

                  return (
                    <tr key={item.id} className="border-t border-gray-100">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
                            <FiBookOpen size={20} />
                          </div>
                          <span className="font-semibold text-gray-800">
                            {item.className}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {teacher?.teacherName || 'Not Assigned'}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.subject || 'Not Assigned'}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          {getStudentCount(item.className)} Students
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                            title="Edit"
                          >
                            <FiEdit size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            className="rounded-lg bg-red-50 p-2 text-red-500 hover:bg-red-100"
                            title="Delete"
                          >
                            <FiTrash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Classes
