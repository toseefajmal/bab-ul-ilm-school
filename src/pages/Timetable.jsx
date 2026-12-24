
import { useEffect, useState } from 'react'
import {
  FiCalendar,
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiX,
  FiSave,
  FiClock,
  FiBookOpen,
  FiUser,
} from 'react-icons/fi'

const TIMETABLE_KEY = 'babUlIlmTimetable'
const CLASS_KEY = 'babUlIlmClasses'
const TEACHER_KEY = 'babUlIlmTeachers'

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

const emptyForm = {
  day: 'Monday',
  period: '',
  startTime: '',
  endTime: '',
  classId: '',
  teacherId: '',
  subject: '',
}

function Timetable() {
  const [timetable, setTimetable] = useState([])
  const [classes, setClasses] = useState([])
  const [teachers, setTeachers] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [selectedDay, setSelectedDay] = useState('All')

  useEffect(() => {
    try {
      const savedTimetable = JSON.parse(
        localStorage.getItem(TIMETABLE_KEY) || '[]'
      )
      const savedClasses = JSON.parse(
        localStorage.getItem(CLASS_KEY) || '[]'
      )
      const savedTeachers = JSON.parse(
        localStorage.getItem(TEACHER_KEY) || '[]'
      )

      setTimetable(Array.isArray(savedTimetable) ? savedTimetable : [])
      setClasses(Array.isArray(savedClasses) ? savedClasses : [])
      setTeachers(Array.isArray(savedTeachers) ? savedTeachers : [])
    } catch {
      setTimetable([])
      setClasses([])
      setTeachers([])
    }
  }, [])

  const saveTimetable = (updated) => {
    try {
      localStorage.setItem(TIMETABLE_KEY, JSON.stringify(updated))
      setTimetable(updated)
    } catch {
      alert('Unable to save timetable.')
    }
  }

  const handleClassChange = (e) => {
    const classId = e.target.value

    const selectedClass = classes.find(
      (item) => String(item.id) === classId
    )

    setForm((prev) => ({
      ...prev,
      classId,
      teacherId: selectedClass?.teacherId
        ? String(selectedClass.teacherId)
        : '',
      subject: selectedClass?.subject || '',
    }))
  }

  const handleChange = (e) => {
    const { name, value } = e.target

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

    const selectedClass = classes.find(
      (item) => String(item.id) === form.classId
    )

    if (!selectedClass) {
      alert('Please select a valid class.')
      return
    }

    if (!selectedClass.teacherId || !selectedClass.subject) {
      alert('Please assign a teacher and subject to this class first.')
      return
    }

    if (form.startTime >= form.endTime) {
      alert('End time must be later than start time.')
      return
    }

    const teacherConflict = timetable.some((item) => {
      if (
        item.id === editingId ||
        String(item.teacherId) !== String(selectedClass.teacherId) ||
        item.day !== form.day
      ) {
        return false
      }

      return (
        form.startTime < item.endTime &&
        form.endTime > item.startTime
      )
    })

    if (teacherConflict) {
      alert('This teacher already has a class during this time.')
      return
    }

    const classConflict = timetable.some((item) => {
      if (
        item.id === editingId ||
        String(item.classId) !== form.classId ||
        item.day !== form.day
      ) {
        return false
      }

      return (
        form.startTime < item.endTime &&
        form.endTime > item.startTime
      )
    })

    if (classConflict) {
      alert('This class already has a period during this time.')
      return
    }

    const timetableData = {
      id: editingId || Date.now(),
      day: form.day,
      period: form.period,
      startTime: form.startTime,
      endTime: form.endTime,
      classId: selectedClass.id,
      className: selectedClass.className,
      teacherId: selectedClass.teacherId,
      subject: selectedClass.subject,
      createdAt: editingId
        ? timetable.find((item) => item.id === editingId)?.createdAt
        : new Date().toISOString(),
    }

    if (editingId) {
      saveTimetable(
        timetable.map((item) =>
          item.id === editingId ? timetableData : item
        )
      )
    } else {
      saveTimetable([...timetable, timetableData])
    }

    resetForm()
  }

  const handleEdit = (item) => {
    setForm({
      day: item.day,
      period: item.period,
      startTime: item.startTime,
      endTime: item.endTime,
      classId: String(item.classId),
      teacherId: String(item.teacherId),
      subject: item.subject,
    })

    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this period?')) {
      return
    }

    saveTimetable(timetable.filter((item) => item.id !== id))
  }

  const getTeacherName = (teacherId) => {
    const teacher = teachers.find(
      (item) => String(item.id) === String(teacherId)
    )

    return teacher?.teacherName || 'Teacher not found'
  }

  const filteredTimetable = timetable
    .filter((item) => {
      const matchesSearch = [
        item.className,
        item.subject,
        getTeacherName(item.teacherId),
        item.day,
      ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesDay =
        selectedDay === 'All' || item.day === selectedDay

      return matchesSearch && matchesDay
    })
    .sort((a, b) => {
      const dayDifference =
        days.indexOf(a.day) - days.indexOf(b.day)

      if (dayDifference !== 0) return dayDifference

      return a.startTime.localeCompare(b.startTime)
    })

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100'

  const labelClass = 'mb-2 block text-sm font-semibold text-gray-700'

  return (
    <div className="min-w-0 max-w-full space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Timetable Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create and manage weekly class schedules.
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
          Add Period
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <FiCalendar size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Periods</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {timetable.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-green-100 p-3 text-green-600">
              <FiBookOpen size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Classes</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {classes.length}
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
              <p className="text-sm text-gray-500">Teachers</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {teachers.length}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="font-bold text-gray-800">
                {editingId ? 'Edit Period' : 'Create New Period'}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Select a class to automatically assign its teacher and subject.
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

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

              <div>
                <label className={labelClass}>Select Day *</label>
                <select
                  required
                  name="day"
                  value={form.day}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {days.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Period Number *</label>
                <input
                  required
                  type="number"
                  min="1"
                  name="period"
                  value={form.period}
                  onChange={handleChange}
                  placeholder="e.g. 1"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Select Class *</label>
                <select
                  required
                  name="classId"
                  value={form.classId}
                  onChange={handleClassChange}
                  className={inputClass}
                >
                  <option value="">Select Class</option>
                  {classes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.className}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Class Teacher</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    readOnly
                    value={
                      getTeacherName(form.teacherId) === 'Teacher not found'
                        ? ''
                        : getTeacherName(form.teacherId)
                    }
                    placeholder="Automatically assigned"
                    className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Subject</label>
                <div className="relative">
                  <FiBookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    readOnly
                    value={form.subject}
                    placeholder="Automatically assigned"
                    className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Start Time *</label>
                <input
                  required
                  type="time"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>End Time *</label>
                <input
                  required
                  type="time"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {classes.length === 0 && (
              <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
                Please create a class in Classes Management first.
              </p>
            )}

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
                disabled={classes.length === 0}
                className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-gray-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiSave size={17} />
                {editingId ? 'Update Period' : 'Save Period'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <FiSearch className="shrink-0 text-gray-400" size={20} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search class, teacher or subject..."
            className="w-full min-w-0 bg-transparent text-sm outline-none"
          />
        </div>

        <select
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500"
        >
          <option value="All">All Days</option>
          {days.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>

      {/* Timetable Records */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-800">Weekly Timetable</h2>
          <p className="mt-1 text-xs text-gray-500">
            All scheduled periods
          </p>
        </div>

        {filteredTimetable.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FiCalendar className="mx-auto mb-3 text-gray-300" size={42} />
            <h3 className="font-semibold text-gray-700">
              No timetable periods found
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Click Add Period to create your first schedule.
            </p>
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Day</th>
                  <th className="px-5 py-4">Period</th>
                  <th className="px-5 py-4">Time</th>
                  <th className="px-5 py-4">Class</th>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Teacher</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTimetable.map((item) => (
                  <tr key={item.id} className="border-t border-gray-100">
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {item.day}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      Period {item.period}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      <span className="flex items-center gap-2">
                        <FiClock className="text-amber-500" />
                        {item.startTime} - {item.endTime}
                      </span>
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-700">
                      {item.className}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.subject}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {getTeacherName(item.teacherId)}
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Timetable
