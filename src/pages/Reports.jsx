
import { useEffect, useState } from 'react'
import {
  FiBarChart2,
  FiUsers,
  FiUser,
  FiCalendar,
  FiDollarSign,
  FiClipboard,
  FiPrinter,
  FiRefreshCw,
  FiSearch,
  FiBookOpen,
} from 'react-icons/fi'

const STORAGE_KEYS = {
  students: 'babUlIlmStudents',
  teachers: 'babUlIlmTeachers',
  attendance: 'babUlIlmAttendance',
  fees: 'babUlIlmFees',
  exams: 'babUlIlmExaminations',
  classes: 'babUlIlmClasses',
}

const reportTabs = [
  { id: 'overview', label: 'Overview', icon: FiBarChart2 },
  { id: 'students', label: 'Students', icon: FiUsers },
  { id: 'teachers', label: 'Teachers', icon: FiUser },
  { id: 'attendance', label: 'Attendance', icon: FiCalendar },
  { id: 'fees', label: 'Fees', icon: FiDollarSign },
  { id: 'exams', label: 'Examinations', icon: FiClipboard },
]

const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

const getAmount = (record) => {
  const value =
    record?.paidAmount ??
    record?.amountPaid ??
    record?.amount ??
    record?.feeAmount ??
    record?.totalAmount ??
    record?.fee ??
    0

  return Number(value) || 0
}

const getStatus = (record) =>
  String(
    record?.status ??
    record?.paymentStatus ??
    record?.attendanceStatus ??
    ''
  ).toLowerCase()

function Reports() {
  const [data, setData] = useState({
    students: [],
    teachers: [],
    attendance: [],
    fees: [],
    exams: [],
    classes: [],
  })

  const [activeTab, setActiveTab] = useState('overview')
  const [search, setSearch] = useState('')
  const [selectedClass, setSelectedClass] = useState('All')

  const loadReports = () => {
    setData({
      students: readStorage(STORAGE_KEYS.students),
      teachers: readStorage(STORAGE_KEYS.teachers),
      attendance: readStorage(STORAGE_KEYS.attendance),
      fees: readStorage(STORAGE_KEYS.fees),
      exams: readStorage(STORAGE_KEYS.exams),
      classes: readStorage(STORAGE_KEYS.classes),
    })
  }

  useEffect(() => {
    loadReports()
  }, [])

  const totalStudents = data.students.length
  const totalTeachers = data.teachers.length
  const totalClasses = data.classes.length
  const totalExams = data.exams.length

  const paidFees = data.fees.reduce((total, item) => {
    const status = getStatus(item)

    if (
      status.includes('paid') &&
      !status.includes('unpaid') &&
      !status.includes('partial')
    ) {
      return total + getAmount(item)
    }

    return total
  }, 0)

  const pendingFees = data.fees.reduce((total, item) => {
    const status = getStatus(item)

    if (
      status.includes('pending') ||
      status.includes('unpaid') ||
      status.includes('due')
    ) {
      return total + getAmount(item)
    }

    return total
  }, 0)

  const presentCount = data.attendance.filter((item) => {
    const status = getStatus(item)
    return status === 'present' || status === 'p'
  }).length

  const absentCount = data.attendance.filter((item) => {
    const status = getStatus(item)
    return status === 'absent' || status === 'a'
  }).length

  const leaveCount = data.attendance.filter((item) => {
    const status = getStatus(item)
    return status.includes('leave') || status === 'l'
  }).length

  const getClassCount = (className) =>
    data.students.filter(
      (student) =>
        String(student.admissionClass || '').toLowerCase() ===
        String(className || '').toLowerCase()
    ).length

  const filteredStudents = data.students.filter((student) => {
    const matchesSearch = [
      student.studentName,
      student.fatherName,
      student.admissionNumber,
      student.phone,
      student.admissionClass,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesClass =
      selectedClass === 'All' ||
      String(student.admissionClass) === selectedClass

    return matchesSearch && matchesClass
  })

  const filteredTeachers = data.teachers.filter((teacher) =>
    [
      teacher.teacherName,
      teacher.subject,
      teacher.qualification,
      teacher.phone,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const filteredAttendance = data.attendance.filter((item) =>
    [
      item.studentName,
      item.name,
      item.className,
      item.admissionClass,
      item.date,
      item.status,
      item.attendanceStatus,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const filteredFees = data.fees.filter((item) =>
    [
      item.studentName,
      item.name,
      item.admissionNumber,
      item.status,
      item.paymentStatus,
      item.receiptNumber,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const filteredExams = data.exams.filter((exam) =>
    [
      exam.examName,
      exam.examType,
      exam.className,
      exam.subject,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const formatDate = (date) => {
    if (!date) return '-'

    const parsed = new Date(date)

    if (Number.isNaN(parsed.getTime())) return date

    return parsed.toLocaleDateString()
  }

  const formatMoney = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString('en-PK')}`

  const handlePrint = () => {
    window.print()
  }

  const statCards = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: FiUsers,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Total Teachers',
      value: totalTeachers,
      icon: FiUser,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Total Classes',
      value: totalClasses,
      icon: FiBookOpen,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Total Examinations',
      value: totalExams,
      icon: FiClipboard,
      color: 'bg-amber-100 text-amber-600',
    },
  ]

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500'

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={24} />
                </div>

                <div>
                  <p className="text-sm text-gray-500">{card.title}</p>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {card.value}
                  </h2>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3 text-green-600">
              <FiDollarSign size={22} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Fees Summary</h3>
              <p className="text-xs text-gray-500">
                Based on saved fee records
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Collected Fees</span>
              <span className="font-bold text-green-600">
                {formatMoney(paidFees)}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <div className="h-full rounded-full bg-green-500" style={{
                width: `${paidFees + pendingFees > 0
                  ? (paidFees / (paidFees + pendingFees)) * 100
                  : 0}%`
              }} />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Pending Fees</span>
              <span className="font-bold text-red-500">
                {formatMoney(pendingFees)}
              </span>
            </div>
          </div>

          {data.fees.length === 0 && (
            <p className="mt-4 text-xs text-gray-400">
              No fee records available.
            </p>
          )}
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
              <FiCalendar size={22} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Attendance Summary</h3>
              <p className="text-xs text-gray-500">
                Based on saved attendance records
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Present</span>
              <span className="font-bold text-green-600">{presentCount}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Absent</span>
              <span className="font-bold text-red-500">{absentCount}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Leave</span>
              <span className="font-bold text-amber-600">{leaveCount}</span>
            </div>

            <div className="border-t border-gray-100 pt-3">
              <p className="text-xs text-gray-400">
                Total attendance entries: {data.attendance.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-bold text-gray-800">
          Class-wise Students
        </h3>

        {data.classes.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-400">
            No classes available.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.classes.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-4"
              >
                <div>
                  <p className="font-semibold text-gray-700">
                    {item.className}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {item.subject || 'No subject'}
                  </p>
                </div>

                <span className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-bold text-blue-700">
                  {getClassCount(item.className)} Students
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  const renderStudents = () => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[750px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Student</th>
            <th className="px-5 py-4">Father Name</th>
            <th className="px-5 py-4">Admission No.</th>
            <th className="px-5 py-4">Class</th>
            <th className="px-5 py-4">Phone</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id || student.admissionNumber} className="border-t">
              <td className="px-5 py-4 font-semibold text-gray-800">
                {student.studentName}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {student.fatherName || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {student.admissionNumber || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {student.admissionClass || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {student.phone || '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredStudents.length === 0 && (
        <p className="p-10 text-center text-sm text-gray-400">
          No students found.
        </p>
      )}
    </div>
  )

  const renderTeachers = () => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Teacher</th>
            <th className="px-5 py-4">Subject</th>
            <th className="px-5 py-4">Qualification</th>
            <th className="px-5 py-4">Experience</th>
            <th className="px-5 py-4">Phone</th>
          </tr>
        </thead>

        <tbody>
          {filteredTeachers.map((teacher) => (
            <tr key={teacher.id} className="border-t">
              <td className="px-5 py-4 font-semibold text-gray-800">
                {teacher.teacherName}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {teacher.subject || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {teacher.qualification || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {teacher.experience || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {teacher.phone || '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredTeachers.length === 0 && (
        <p className="p-10 text-center text-sm text-gray-400">
          No teachers found.
        </p>
      )}
    </div>
  )

  const renderAttendance = () => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Student</th>
            <th className="px-5 py-4">Class</th>
            <th className="px-5 py-4">Date</th>
            <th className="px-5 py-4">Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredAttendance.map((item, index) => {
            const status = getStatus(item)

            return (
              <tr key={item.id || index} className="border-t">
                <td className="px-5 py-4 font-semibold text-gray-800">
                  {item.studentName || item.name || '-'}
                </td>
                <td className="px-5 py-4 text-gray-600">
                  {item.className || item.admissionClass || '-'}
                </td>
                <td className="px-5 py-4 text-gray-600">
                  {formatDate(item.date || item.attendanceDate)}
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize text-gray-700">
                    {status || 'Not specified'}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {filteredAttendance.length === 0 && (
        <p className="p-10 text-center text-sm text-gray-400">
          No attendance records found.
        </p>
      )}
    </div>
  )

  const renderFees = () => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[750px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Student</th>
            <th className="px-5 py-4">Receipt No.</th>
            <th className="px-5 py-4">Amount</th>
            <th className="px-5 py-4">Date</th>
            <th className="px-5 py-4">Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredFees.map((item, index) => (
            <tr key={item.id || index} className="border-t">
              <td className="px-5 py-4 font-semibold text-gray-800">
                {item.studentName || item.name || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {item.receiptNumber || item.receiptNo || '-'}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {formatMoney(getAmount(item))}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {formatDate(item.date || item.paymentDate)}
              </td>
              <td className="px-5 py-4 capitalize text-gray-600">
                {getStatus(item) || 'Not specified'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredFees.length === 0 && (
        <p className="p-10 text-center text-sm text-gray-400">
          No fee records found.
        </p>
      )}
    </div>
  )

  const renderExams = () => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[750px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Exam</th>
            <th className="px-5 py-4">Type</th>
            <th className="px-5 py-4">Class</th>
            <th className="px-5 py-4">Subject</th>
            <th className="px-5 py-4">Date</th>
            <th className="px-5 py-4">Total Marks</th>
          </tr>
        </thead>

        <tbody>
          {filteredExams.map((exam) => (
            <tr key={exam.id} className="border-t">
              <td className="px-5 py-4 font-semibold text-gray-800">
                {exam.examName}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {exam.examType}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {exam.className}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {exam.subject}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {formatDate(exam.examDate)}
              </td>
              <td className="px-5 py-4 text-gray-600">
                {exam.totalMarks}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredExams.length === 0 && (
        <p className="p-10 text-center text-sm text-gray-400">
          No examination records found.
        </p>
      )}
    </div>
  )

  const renderActiveReport = () => {
    switch (activeTab) {
      case 'students':
        return renderStudents()
      case 'teachers':
        return renderTeachers()
      case 'attendance':
        return renderAttendance()
      case 'fees':
        return renderFees()
      case 'exams':
        return renderExams()
      case 'overview':
      default:
        return renderOverview()
    }
  }

  return (
    <div className="min-w-0 max-w-full space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Reports Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and print school performance reports.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadReports}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            <FiRefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-gray-950 hover:bg-amber-400"
          >
            <FiPrinter size={18} />
            Print Report
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="flex gap-2 overflow-x-auto rounded-xl border border-gray-100 bg-white p-3 shadow-sm print:hidden">
        {reportTabs.map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id)
                setSearch('')
                setSelectedClass('All')
              }}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                active
                  ? 'bg-amber-400 text-gray-950'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Search and Filter */}
      {activeTab !== 'overview' && (
        <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row print:hidden">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <FiSearch className="shrink-0 text-gray-400" size={20} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
              className="w-full min-w-0 bg-transparent text-sm outline-none"
            />
          </div>

          {activeTab === 'students' && (
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className={inputClass}
            >
              <option value="All">All Classes</option>
              {data.classes.map((item) => (
                <option key={item.id} value={item.className}>
                  {item.className}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* Report Content */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-bold text-gray-800">
              {reportTabs.find((tab) => tab.id === activeTab)?.label} Report
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Bab-ul-Ilm School Management System
            </p>
          </div>

          <p className="text-xs text-gray-400">
            Generated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="p-5">
          {renderActiveReport()}
        </div>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }

          .app-content,
          .app-content * {
            visibility: visible;
          }

          .app-content {
            margin: 0 !important;
            width: 100% !important;
          }

          aside,
          button,
          input,
          select {
            display: none !important;
          }

          .app-main {
            padding: 0 !important;
          }

          table {
            width: 100% !important;
          }

          tr {
            break-inside: avoid;
          }
        }
      `}</style>
    </div>
  )
}

export default Reports
