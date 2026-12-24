
import { useEffect, useState } from 'react'
import {
  FiClipboard,
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiX,
  FiSave,
  FiCalendar,
  FiBookOpen,
  FiAward,
} from 'react-icons/fi'

const EXAM_KEY = 'babUlIlmExaminations'
const CLASS_KEY = 'babUlIlmClasses'

const emptyForm = {
  examName: '',
  classId: '',
  subject: '',
  examDate: '',
  totalMarks: '',
  passingMarks: '',
  examType: 'Monthly Test',
}

function Examinations() {
  const [exams, setExams] = useState([])
  const [classes, setClasses] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [filterClass, setFilterClass] = useState('All')

  useEffect(() => {
    try {
      const savedExams = JSON.parse(
        localStorage.getItem(EXAM_KEY) || '[]'
      )
      const savedClasses = JSON.parse(
        localStorage.getItem(CLASS_KEY) || '[]'
      )

      setExams(Array.isArray(savedExams) ? savedExams : [])
      setClasses(Array.isArray(savedClasses) ? savedClasses : [])
    } catch {
      setExams([])
      setClasses([])
    }
  }, [])

  const saveExams = (updatedExams) => {
    try {
      localStorage.setItem(EXAM_KEY, JSON.stringify(updatedExams))
      setExams(updatedExams)
    } catch {
      alert('Unable to save exam data.')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleClassChange = (e) => {
    const classId = e.target.value

    const selectedClass = classes.find(
      (item) => String(item.id) === classId
    )

    setForm((prev) => ({
      ...prev,
      classId,
      subject: selectedClass?.subject || '',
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

    const total = Number(form.totalMarks)
    const passing = Number(form.passingMarks)

    if (total <= 0 || passing < 0 || passing > total) {
      alert('Please enter valid total and passing marks.')
      return
    }

    if (!selectedClass.subject) {
      alert('Please assign a subject to this class first.')
      return
    }

    const duplicate = exams.some((exam) =>
      exam.id !== editingId &&
      exam.examName.trim().toLowerCase() === form.examName.trim().toLowerCase() &&
      String(exam.classId) === form.classId &&
      exam.subject.toLowerCase() === form.subject.toLowerCase() &&
      exam.examDate === form.examDate
    )

    if (duplicate) {
      alert('This exam already exists for the selected class and date.')
      return
    }

    const examData = {
      id: editingId || Date.now(),
      examName: form.examName.trim(),
      classId: selectedClass.id,
      className: selectedClass.className,
      subject: selectedClass.subject,
      examDate: form.examDate,
      totalMarks: total,
      passingMarks: passing,
      examType: form.examType,
      createdAt: editingId
        ? exams.find((exam) => exam.id === editingId)?.createdAt
        : new Date().toISOString(),
    }

    if (editingId) {
      saveExams(
        exams.map((exam) =>
          exam.id === editingId ? examData : exam
        )
      )
    } else {
      saveExams([...exams, examData])
    }

    resetForm()
  }

  const handleEdit = (exam) => {
    setForm({
      examName: exam.examName,
      classId: String(exam.classId),
      subject: exam.subject,
      examDate: exam.examDate,
      totalMarks: String(exam.totalMarks),
      passingMarks: String(exam.passingMarks),
      examType: exam.examType,
    })

    setEditingId(exam.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this exam?')) {
      return
    }

    saveExams(exams.filter((exam) => exam.id !== id))
  }

  const filteredExams = exams
    .filter((exam) => {
      const matchesSearch = [
        exam.examName,
        exam.className,
        exam.subject,
        exam.examType,
      ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesClass =
        filterClass === 'All' ||
        String(exam.classId) === filterClass

      return matchesSearch && matchesClass
    })
    .sort((a, b) => a.examDate.localeCompare(b.examDate))

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100'

  const labelClass = 'mb-2 block text-sm font-semibold text-gray-700'

  return (
    <div className="min-w-0 max-w-full space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Examinations Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create and manage school examinations.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-gray-950 transition hover:bg-amber-400"
        >
          <FiPlus size={18} />
          Add Exam
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <FiClipboard size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Exams</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {exams.length}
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
                {new Set(exams.map((exam) => String(exam.classId))).size}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <FiAward size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Exam Types</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {new Set(exams.map((exam) => exam.examType)).size}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="font-bold text-gray-800">
                {editingId ? 'Edit Examination' : 'Create New Examination'}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Enter examination details below.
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
                <label className={labelClass}>Exam Name *</label>
                <input
                  required
                  name="examName"
                  value={form.examName}
                  onChange={handleChange}
                  placeholder="e.g. First Term Examination"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Exam Type *</label>
                <select
                  required
                  name="examType"
                  value={form.examType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Monthly Test</option>
                  <option>Weekly Test</option>
                  <option>Mid Term</option>
                  <option>Final Term</option>
                  <option>Annual Examination</option>
                  <option>Practical</option>
                </select>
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
                <label className={labelClass}>Subject</label>
                <input
                  readOnly
                  value={form.subject}
                  placeholder="Automatically assigned"
                  className={`${inputClass} cursor-not-allowed bg-gray-50`}
                />
              </div>

              <div>
                <label className={labelClass}>Exam Date *</label>
                <input
                  required
                  type="date"
                  name="examDate"
                  value={form.examDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Total Marks *</label>
                <input
                  required
                  type="number"
                  min="1"
                  name="totalMarks"
                  value={form.totalMarks}
                  onChange={handleChange}
                  placeholder="e.g. 100"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Passing Marks *</label>
                <input
                  required
                  type="number"
                  min="0"
                  name="passingMarks"
                  value={form.passingMarks}
                  onChange={handleChange}
                  placeholder="e.g. 40"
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
                {editingId ? 'Update Exam' : 'Save Exam'}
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
            placeholder="Search exam, class or subject..."
            className="w-full min-w-0 bg-transparent text-sm outline-none"
          />
        </div>

        <select
          value={filterClass}
          onChange={(e) => setFilterClass(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500"
        >
          <option value="All">All Classes</option>
          {classes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.className}
            </option>
          ))}
        </select>
      </div>

      {/* Exam Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-800">Examination Records</h2>
          <p className="mt-1 text-xs text-gray-500">
            All scheduled examinations
          </p>
        </div>

        {filteredExams.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FiClipboard className="mx-auto mb-3 text-gray-300" size={42} />
            <h3 className="font-semibold text-gray-700">
              No examinations found
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Click Add Exam to create your first examination.
            </p>
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Exam Name</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Class</th>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Exam Date</th>
                  <th className="px-5 py-4">Total Marks</th>
                  <th className="px-5 py-4">Passing Marks</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredExams.map((exam) => (
                  <tr key={exam.id} className="border-t border-gray-100">
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {exam.examName}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                        {exam.examType}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {exam.className}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {exam.subject}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      <span className="flex items-center gap-2">
                        <FiCalendar className="text-amber-500" />
                        {exam.examDate}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {exam.totalMarks}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {exam.passingMarks}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(exam)}
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                          title="Edit"
                        >
                          <FiEdit size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(exam.id)}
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

export default Examinations
