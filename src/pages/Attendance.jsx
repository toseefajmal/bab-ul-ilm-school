
import { useEffect, useMemo, useState } from 'react'
import {
  FiCalendar,
  FiUsers,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiSave,
  FiSearch,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'

const STUDENTS_KEY = 'babUlIlmStudents'
const ATTENDANCE_KEY = 'babUlIlmAttendance'

function Attendance() {
  const { isUrdu } = useLanguage()

  const [students, setStudents] = useState([])
  const [attendance, setAttendance] = useState({})
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [selectedClass, setSelectedClass] = useState('All')
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  const text = {
    title: isUrdu ? 'طلباء کی حاضری' : 'Student Attendance',
    subtitle: isUrdu
      ? 'روزانہ طلباء کی حاضری ریکارڈ کریں'
      : 'Record and manage daily student attendance',
    date: isUrdu ? 'تاریخ منتخب کریں' : 'Select Date',
    class: isUrdu ? 'کلاس منتخب کریں' : 'Select Class',
    all: isUrdu ? 'تمام کلاسز' : 'All Classes',
    search: isUrdu ? 'طالب علم تلاش کریں...' : 'Search student...',
    student: isUrdu ? 'طالب علم' : 'Student',
    admission: isUrdu ? 'داخلہ نمبر' : 'Admission No.',
    status: isUrdu ? 'حاضری کی حیثیت' : 'Attendance Status',
    present: isUrdu ? 'حاضر' : 'Present',
    absent: isUrdu ? 'غیر حاضر' : 'Absent',
    leave: isUrdu ? 'چھٹی' : 'Leave',
    save: isUrdu ? 'حاضری محفوظ کریں' : 'Save Attendance',
    total: isUrdu ? 'کل طلباء' : 'Total Students',
    presentCount: isUrdu ? 'حاضر' : 'Present',
    absentCount: isUrdu ? 'غیر حاضر' : 'Absent',
    leaveCount: isUrdu ? 'چھٹی' : 'On Leave',
    noStudents: isUrdu
      ? 'اس کلاس میں کوئی طالب علم موجود نہیں'
      : 'No students found',
    success: isUrdu
      ? 'حاضری کامیابی سے محفوظ ہوگئی!'
      : 'Attendance saved successfully!',
    notMarked: isUrdu ? 'بغیر نشان زد' : 'Not Marked',
  }

  useEffect(() => {
    const savedStudents = JSON.parse(
      localStorage.getItem(STUDENTS_KEY) || '[]'
    )

    setStudents(savedStudents)
  }, [])

  useEffect(() => {
    const savedAttendance = JSON.parse(
      localStorage.getItem(ATTENDANCE_KEY) || '{}'
    )

    const dateAttendance = savedAttendance[selectedDate] || {}

    setAttendance(dateAttendance)
    setMessage('')
  }, [selectedDate])

  const classes = useMemo(() => {
    return [
      ...new Set(
        students
          .map((student) => student.admissionClass)
          .filter(Boolean)
      ),
    ]
  }, [students])

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesClass =
        selectedClass === 'All' ||
        student.admissionClass === selectedClass

      const matchesSearch =
        student.studentName?.toLowerCase().includes(search.toLowerCase()) ||
        student.admissionNumber?.toLowerCase().includes(search.toLowerCase())

      return matchesClass && matchesSearch
    })
  }, [students, selectedClass, search])

  const counts = {
    present: filteredStudents.filter(
      (student) => attendance[student.admissionNumber] === 'Present'
    ).length,

    absent: filteredStudents.filter(
      (student) => attendance[student.admissionNumber] === 'Absent'
    ).length,

    leave: filteredStudents.filter(
      (student) => attendance[student.admissionNumber] === 'Leave'
    ).length,
  }

  const markAttendance = (admissionNumber, status) => {
    setAttendance((previous) => ({
      ...previous,
      [admissionNumber]: status,
    }))

    setMessage('')
  }

  const saveAttendance = () => {
    const savedAttendance = JSON.parse(
      localStorage.getItem(ATTENDANCE_KEY) || '{}'
    )

    savedAttendance[selectedDate] = attendance

    localStorage.setItem(
      ATTENDANCE_KEY,
      JSON.stringify(savedAttendance)
    )

    setMessage(text.success)
  }

  const statusButton = (student, status, label, color) => {
    const isActive =
      attendance[student.admissionNumber] === status

    return (
      <button
        type="button"
        onClick={() => markAttendance(student.admissionNumber, status)}
        className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
          isActive
            ? `${color} text-white shadow-sm`
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          {text.title}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {text.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
            <FiCalendar className="text-amber-600" />
            {text.date}
          </label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-3 outline-none focus:border-amber-500"
          />
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
            <FiUsers className="text-amber-600" />
            {text.class}
          </label>

          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-3 outline-none focus:border-amber-500"
          >
            <option value="All">{text.all}</option>

            {classes.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <SummaryCard
          title={text.total}
          value={filteredStudents.length}
          icon={<FiUsers />}
          color="bg-blue-50 text-blue-600"
        />

        <SummaryCard
          title={text.presentCount}
          value={counts.present}
          icon={<FiCheckCircle />}
          color="bg-green-50 text-green-600"
        />

        <SummaryCard
          title={text.absentCount}
          value={counts.absent}
          icon={<FiXCircle />}
          color="bg-red-50 text-red-600"
        />

        <SummaryCard
          title={text.leaveCount}
          value={counts.leave}
          icon={<FiClock />}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-bold text-gray-800">
            {isUrdu ? 'طلباء کی فہرست' : 'Students List'}
          </h2>

          <div className="relative w-full sm:max-w-xs">
            <FiSearch className="absolute left-3 top-3.5 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={text.search}
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">#</th>
                <th className="px-5 py-4">{text.student}</th>
                <th className="px-5 py-4">{text.admission}</th>
                <th className="px-5 py-4">{text.status}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student, index) => (
                  <tr
                    key={student.admissionNumber}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 text-sm text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {student.photo ? (
                          <img
                            src={student.photo}
                            alt=""
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 font-bold text-amber-700">
                            {student.studentName?.charAt(0)}
                          </div>
                        )}

                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {student.studentName}
                          </p>
                          <p className="text-xs text-gray-400">
                            {student.admissionClass}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {student.admissionNumber}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        {statusButton(
                          student,
                          'Present',
                          text.present,
                          'bg-green-600'
                        )}

                        {statusButton(
                          student,
                          'Absent',
                          text.absent,
                          'bg-red-600'
                        )}

                        {statusButton(
                          student,
                          'Leave',
                          text.leave,
                          'bg-amber-500'
                        )}
                      </div>

                      {!attendance[student.admissionNumber] && (
                        <p className="mt-2 text-xs text-gray-400">
                          {text.notMarked}
                        </p>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    {text.noStudents}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-gray-100 p-4 sm:flex-row sm:items-center">
          {message && (
            <p className="text-sm font-medium text-green-600">
              {message}
            </p>
          )}

          <button
            type="button"
            onClick={saveAttendance}
            disabled={filteredStudents.length === 0}
            className="flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiSave />
            {text.save}
          </button>
        </div>
      </div>
    </div>
  )
}

function SummaryCard({ title, value, icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-800">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 text-xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default Attendance
