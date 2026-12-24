
import { useEffect, useState } from 'react'
import {
  FiUsers,
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiX,
  FiSave,
  FiUser,
  FiPhone,
  FiBookOpen,
  FiCalendar,
  FiDollarSign,
  FiCamera,
  FiUpload,
} from 'react-icons/fi'

const STORAGE_KEY = 'babUlIlmTeachers'

const emptyForm = {
  teacherName: '',
  fatherName: '',
  gender: '',
  phone: '',
  email: '',
  qualification: '',
  subject: '',
  experience: '',
  joiningDate: '',
  salary: '',
  address: '',
  photo: '',
}

function Teachers() {
  const [teachers, setTeachers] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      setTeachers(Array.isArray(saved) ? saved : [])
    } catch {
      setTeachers([])
    }
  }, [])

  const saveTeachers = (updatedTeachers) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTeachers))
      setTeachers(updatedTeachers)
    } catch {
      alert('Storage full! Please upload a smaller teacher image.')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image.')
      return
    }

    if (file.size > 1024 * 1024) {
      alert('Image size must be less than 1 MB.')
      e.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        photo: reader.result,
      }))
    }

    reader.readAsDataURL(file)
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const teacherData = {
      ...form,
      id: editingId || Date.now(),
      createdAt: editingId
        ? teachers.find((teacher) => teacher.id === editingId)?.createdAt
        : new Date().toISOString(),
    }

    if (editingId) {
      const updated = teachers.map((teacher) =>
        teacher.id === editingId ? teacherData : teacher
      )
      saveTeachers(updated)
    } else {
      saveTeachers([...teachers, teacherData])
    }

    resetForm()
  }

  const handleEdit = (teacher) => {
    setForm({
      ...emptyForm,
      ...teacher,
    })

    setEditingId(teacher.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this teacher?')) {
      return
    }

    saveTeachers(teachers.filter((teacher) => teacher.id !== id))
  }

  const filteredTeachers = teachers.filter((teacher) =>
    [
      teacher.teacherName,
      teacher.phone,
      teacher.subject,
      teacher.qualification,
    ]
      .join(' ')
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
            Teachers Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage school teachers and their information.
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
          Add Teacher
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <FiUsers size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Teachers</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {teachers.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-green-100 p-3 text-green-600">
              <FiUser size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Registered Subjects</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {new Set(teachers.map((teacher) => teacher.subject).filter(Boolean)).size}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex min-w-0 items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <FiSearch className="shrink-0 text-gray-400" size={20} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by teacher name, phone or subject..."
          className="w-full min-w-0 bg-transparent text-sm outline-none"
        />
      </div>

      {/* Teacher Form */}
      {showForm && (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="font-bold text-gray-800">
                {editingId ? 'Edit Teacher' : 'Register New Teacher'}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Enter complete teacher information below.
              </p>
            </div>

            <button
              onClick={resetForm}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <FiX size={21} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-5">
            {/* Profile Image */}
            <div className="border-b border-gray-100 pb-6">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-700">
                <FiCamera className="text-amber-500" />
                Teacher Profile Photo
              </h3>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-amber-100 bg-gray-100">
                  {form.photo ? (
                    <img
                      src={form.photo}
                      alt="Teacher preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <FiUser size={48} className="text-gray-400" />
                  )}
                </div>

                <div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-gray-950 transition hover:bg-amber-400">
                    <FiUpload size={17} />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>

                  <p className="mt-2 text-xs text-gray-500">
                    JPG, PNG or WEBP. Maximum size: 1 MB.
                  </p>

                  {form.photo && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, photo: '' }))
                      }
                      className="mt-2 text-xs font-semibold text-red-500 hover:text-red-700"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div>
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-700">
                <FiUser className="text-amber-500" />
                Personal Information
              </h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                <div>
                  <label className={labelClass}>Teacher Name *</label>
                  <input required name="teacherName" value={form.teacherName} onChange={handleChange} placeholder="Enter teacher name" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Father Name *</label>
                  <input required name="fatherName" value={form.fatherName} onChange={handleChange} placeholder="Enter father name" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Gender *</label>
                  <select required name="gender" value={form.gender} onChange={handleChange} className={inputClass}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-t border-gray-100 pt-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-700">
                <FiPhone className="text-amber-500" />
                Contact Information
              </h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input required type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="03XXXXXXXXX" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="teacher@example.com" className={inputClass} />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Address</label>
                  <textarea name="address" value={form.address} onChange={handleChange} rows="3" placeholder="Enter complete address" className={inputClass} />
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="border-t border-gray-100 pt-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-700">
                <FiBookOpen className="text-amber-500" />
                Academic Information
              </h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                <div>
                  <label className={labelClass}>Qualification *</label>
                  <input required name="qualification" value={form.qualification} onChange={handleChange} placeholder="e.g. BS, MA, MPhil" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Subject / Specialization *</label>
                  <input required name="subject" value={form.subject} onChange={handleChange} placeholder="e.g. Mathematics" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Experience</label>
                  <input name="experience" value={form.experience} onChange={handleChange} placeholder="e.g. 3 Years" className={inputClass} />
                </div>
              </div>
            </div>

            {/* Employment Information */}
            <div className="border-t border-gray-100 pt-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-700">
                <FiCalendar className="text-amber-500" />
                Employment Information
              </h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Joining Date *</label>
                  <input required type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Monthly Salary (Rs.) *</label>
                  <div className="relative">
                    <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input required type="number" min="0" name="salary" value={form.salary} onChange={handleChange} placeholder="Enter monthly salary" className={`${inputClass} pl-10`} />
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
              <button type="button" onClick={resetForm} className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50">
                Cancel
              </button>

              <button type="submit" className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-gray-950 hover:bg-amber-400">
                <FiSave size={17} />
                {editingId ? 'Update Teacher' : 'Save Teacher'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Teachers Table */}
      <div className="min-w-0 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-800">Teacher Records</h2>
          <p className="mt-1 text-xs text-gray-500">All registered teachers</p>
        </div>

        {filteredTeachers.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FiUsers className="mx-auto mb-3 text-gray-300" size={42} />
            <h3 className="font-semibold text-gray-700">
              {search ? 'No matching teachers found' : 'No teachers registered yet'}
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              {search ? 'Try another search term.' : 'Click Add Teacher to register your first teacher.'}
            </p>
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Teacher</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Qualification</th>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Salary</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id} className="border-t border-gray-100">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-amber-50 text-amber-600">
                          {teacher.photo ? (
                            <img src={teacher.photo} alt={teacher.teacherName} className="h-full w-full object-cover" />
                          ) : (
                            <FiUser size={22} />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{teacher.teacherName}</p>
                          <p className="mt-1 text-xs text-gray-400">{teacher.fatherName}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-600">{teacher.phone}</td>
                    <td className="px-5 py-4 text-gray-600">{teacher.qualification}</td>
                    <td className="px-5 py-4 text-gray-600">{teacher.subject}</td>
                    <td className="px-5 py-4 font-semibold text-gray-700">
                      Rs. {Number(teacher.salary).toLocaleString()}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEdit(teacher)} className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100" title="Edit">
                          <FiEdit size={17} />
                        </button>

                        <button onClick={() => handleDelete(teacher.id)} className="rounded-lg bg-red-50 p-2 text-red-500 hover:bg-red-100" title="Delete">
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

export default Teachers
