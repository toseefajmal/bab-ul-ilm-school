
import { useEffect, useMemo, useState } from 'react'
import {
  FiUsers,
  FiSearch,
  FiEye,
  FiTrash2,
  FiUser,
  FiX,
  FiBookOpen,
  FiPhone,
  FiCalendar,
  FiHash,
  FiEdit2,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'
import { toUrdu } from '../utils/urduTransliteration'

const STORAGE_KEY = 'babUlIlmStudents'

const classes = [
  'All Classes',
  'Playgroup',
  'Nursery',
  'KG',
  ...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`),
]

function Students({ onEdit }) {
  const { isUrdu } = useLanguage()

  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [selectedClass, setSelectedClass] = useState('All Classes')
  const [selectedStudent, setSelectedStudent] = useState(null)

  const loadStudents = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      setStudents(Array.isArray(saved) ? saved : [])
    } catch {
      setStudents([])
    }
  }

  useEffect(() => {
    loadStudents()

    window.addEventListener('storage', loadStudents)

    return () => {
      window.removeEventListener('storage', loadStudents)
    }
  }, [])

  const showName = (name) => {
    return isUrdu ? toUrdu(name) : name || '-'
  }

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const name = student.studentName || ''
      const father = student.fatherName || ''
      const admissionNo = student.admissionNumber || ''
      const mobile = student.phone || ''

      const searchValues = [
        name,
        father,
        admissionNo,
        mobile,
        toUrdu(name),
        toUrdu(father),
      ]

      const matchesSearch = searchValues.some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )

      const matchesClass =
        selectedClass === 'All Classes' ||
        student.admissionClass === selectedClass

      return matchesSearch && matchesClass
    })
  }, [students, search, selectedClass])

  const deleteStudent = (student) => {
    const confirmed = window.confirm(
      isUrdu
        ? `کیا آپ واقعی ${showName(student.studentName || 'اس طالب علم')} کو حذف کرنا چاہتے ہیں؟`
        : `Are you sure you want to delete ${student.studentName || 'this student'}?`
    )

    if (!confirmed) return

    const updated = students.filter((item) => {
      if (student.admissionNumber) {
        return item.admissionNumber !== student.admissionNumber
      }

      return item.createdAt !== student.createdAt
    })

    setStudents(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setSelectedStudent(null)
  }

  const handleEdit = (student) => {
    setSelectedStudent(null)
    onEdit(student)
  }

  const translateClass = (item) => {
    if (!isUrdu) return item

    if (item === 'All Classes') return 'تمام جماعتیں'
    if (item === 'Playgroup') return 'پلے گروپ'
    if (item === 'Nursery') return 'نرسری'
    if (item === 'KG') return 'کے جی'

    if (item.startsWith('Class ')) {
      return `جماعت ${item.replace('Class ', '')}`
    }

    return item
  }

  const detailItems = selectedStudent
    ? [
        {
          label: isUrdu ? 'والد کا نام' : 'Father Name',
          value: showName(selectedStudent.fatherName),
          icon: FiUser,
        },
        {
          label: isUrdu ? 'جماعت' : 'Class',
          value: translateClass(selectedStudent.admissionClass || '-'),
          icon: FiBookOpen,
        },
        {
          label: isUrdu ? 'موبائل نمبر' : 'Mobile',
          value: selectedStudent.phone,
          icon: FiPhone,
        },
        {
          label: isUrdu ? 'تاریخ پیدائش' : 'Date of Birth',
          value: selectedStudent.dob,
          icon: FiCalendar,
        },
        {
          label: isUrdu ? 'جنس' : 'Gender',
          value: isUrdu
            ? selectedStudent.gender === 'Male'
              ? 'لڑکا'
              : selectedStudent.gender === 'Female'
                ? 'لڑکی'
                : selectedStudent.gender
            : selectedStudent.gender,
          icon: FiUser,
        },
        {
          label: isUrdu ? 'ب فارم نمبر' : 'B-Form',
          value: selectedStudent.bForm,
          icon: FiHash,
        },
        {
          label: isUrdu ? 'والد کا شناختی کارڈ نمبر' : 'Father CNIC',
          value: selectedStudent.fatherCnic,
          icon: FiHash,
        },
        {
          label: isUrdu ? 'داخلے کی تاریخ' : 'Admission Date',
          value: selectedStudent.admissionDate,
          icon: FiCalendar,
        },
        {
          label: isUrdu ? 'واٹس ایپ نمبر' : 'WhatsApp',
          value: selectedStudent.whatsapp,
          icon: FiPhone,
        },
        {
          label: isUrdu ? 'مکمل پتہ' : 'Address',
          value: isUrdu
            ? toUrdu(selectedStudent.address)
            : selectedStudent.address,
          icon: FiBookOpen,
        },
      ]
    : []

  return (
    <div dir={isUrdu ? 'rtl' : 'ltr'} className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-amber-600">
            {isUrdu ? 'طلبہ کا انتظام' : 'STUDENT MANAGEMENT'}
          </p>

          <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">
            {isUrdu ? 'تمام طلبہ' : 'All Students'}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {isUrdu
              ? 'اسکول میں داخل تمام طلبہ کا ریکارڈ'
              : 'Manage and view all registered student records.'}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
          <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
            <FiUsers size={22} />
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {isUrdu ? 'کل طلبہ' : 'Total Students'}
            </p>

            <h2 className="text-2xl font-bold text-slate-800">
              {students.length}
            </h2>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row">
        <div className="relative flex-1">
          <FiSearch
            className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${
              isUrdu ? 'right-4' : 'left-4'
            }`}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isUrdu
                ? 'نام، داخلہ نمبر یا موبائل سے تلاش کریں...'
                : 'Search by name, admission no, mobile...'
            }
            className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white ${
              isUrdu ? 'pr-11 pl-4' : 'pl-11 pr-4'
            }`}
          />
        </div>

        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-amber-500"
        >
          {classes.map((item) => (
            <option key={item} value={item}>
              {translateClass(item)}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-bold text-slate-800">
            {isUrdu ? 'طلبہ کی فہرست' : 'Students List'}
          </h2>

          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            {filteredStudents.length} {isUrdu ? 'ریکارڈ' : 'Records'}
          </span>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 rounded-full bg-slate-100 p-5 text-slate-400">
              <FiUsers size={32} />
            </div>

            <h3 className="font-bold text-slate-700">
              {isUrdu ? 'کوئی طالب علم نہیں ملا' : 'No Students Found'}
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              {isUrdu
                ? students.length === 0
                  ? 'پہلے داخلہ فارم کے ذریعے طلبہ شامل کریں۔'
                  : 'تلاش یا جماعت کا فلٹر تبدیل کرکے دیکھیں۔'
                : students.length === 0
                  ? 'Add students through the Admissions page first.'
                  : 'Try changing your search or class filter.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table
              className={`w-full min-w-[900px] ${
                isUrdu ? 'text-right' : 'text-left'
              }`}
            >
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">
                    {isUrdu ? 'طالب علم' : 'Student'}
                  </th>
                  <th className="px-5 py-4">
                    {isUrdu ? 'داخلہ نمبر' : 'Admission No.'}
                  </th>
                  <th className="px-5 py-4">
                    {isUrdu ? 'والد کا نام' : 'Father Name'}
                  </th>
                  <th className="px-5 py-4">
                    {isUrdu ? 'جماعت' : 'Class'}
                  </th>
                  <th className="px-5 py-4">
                    {isUrdu ? 'موبائل نمبر' : 'Mobile'}
                  </th>
                  <th className="px-5 py-4">
                    {isUrdu ? 'کارروائی' : 'Actions'}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map((student, index) => (
                  <tr
                    key={student.admissionNumber || student.createdAt || index}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {student.photo ? (
                          <img
                            src={student.photo}
                            alt={student.studentName}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                            <FiUser size={19} />
                          </div>
                        )}

                        <span className="font-semibold text-slate-700">
                          {showName(student.studentName)}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-600">
                      {student.admissionNumber || '-'}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {showName(student.fatherName)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                        {translateClass(student.admissionClass || '-')}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {student.phone || '-'}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedStudent(student)}
                          title={isUrdu ? 'طالب علم کی تفصیلات' : 'View Student'}
                          aria-label={isUrdu ? 'تفصیلات دیکھیں' : 'View Student'}
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                        >
                          <FiEye size={17} />
                        </button>

                        <button
                          onClick={() => handleEdit(student)}
                          title={isUrdu ? 'طالب علم میں ترمیم' : 'Edit Student'}
                          aria-label={isUrdu ? 'ترمیم کریں' : 'Edit Student'}
                          className="rounded-lg bg-amber-50 p-2 text-amber-600 transition hover:bg-amber-100"
                        >
                          <FiEdit2 size={17} />
                        </button>

                        <button
                          onClick={() => deleteStudent(student)}
                          title={isUrdu ? 'طالب علم حذف کریں' : 'Delete Student'}
                          aria-label={isUrdu ? 'حذف کریں' : 'Delete Student'}
                          className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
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

      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            dir={isUrdu ? 'rtl' : 'ltr'}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-bold text-slate-800">
                {isUrdu ? 'طالب علم کی مکمل تفصیلات' : 'Student Details'}
              </h2>

              <button
                onClick={() => setSelectedStudent(null)}
                aria-label={isUrdu ? 'بند کریں' : 'Close'}
                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-center gap-4">
                {selectedStudent.photo ? (
                  <img
                    src={selectedStudent.photo}
                    alt=""
                    className="h-20 w-20 rounded-2xl object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <FiUser size={32} />
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    {showName(selectedStudent.studentName)}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500" dir="ltr">
                    {selectedStudent.admissionNumber || '-'}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {detailItems.map((item) => {
                  const Icon = item.icon

                  return (
                    <div key={item.label} className="rounded-xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                        <Icon size={14} />
                        {item.label}
                      </div>

                      <p className="break-words text-sm font-semibold text-slate-700">
                        {item.value || '-'}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t p-5">
              <button
                onClick={() => handleEdit(selectedStudent)}
                className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-gray-950 hover:bg-amber-400"
              >
                {isUrdu ? 'ترمیم کریں' : 'Edit Student'}
              </button>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {isUrdu ? 'بند کریں' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Students
