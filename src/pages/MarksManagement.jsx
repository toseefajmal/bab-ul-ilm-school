
import { useEffect, useMemo, useState } from 'react'
import {
  FiClipboard,
  FiSave,
  FiSearch,
  FiBookOpen,
  FiUsers,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'

const STUDENT_KEY = 'babUlIlmStudents'
const CLASS_KEY = 'babUlIlmClasses'
const EXAM_KEY = 'babUlIlmExaminations'
const MARKS_KEY = 'babUlIlmMarks'

function readData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

function MarksManagement() {
  const { isUrdu } = useLanguage()

  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [exams, setExams] = useState([])
  const [marks, setMarks] = useState([])

  const [selectedClass, setSelectedClass] = useState('')
  const [selectedExam, setSelectedExam] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    setStudents(readData(STUDENT_KEY))
    setClasses(readData(CLASS_KEY))
    setExams(readData(EXAM_KEY))
    setMarks(readData(MARKS_KEY))
  }, [])

  const currentExam = exams.find(
    (exam) => String(exam.id) === String(selectedExam)
  )

  const subjects = useMemo(() => {
    const list = exams
      .filter((exam) => String(exam.classId) === String(selectedClass))
      .map((exam) => exam.subject)
      .filter(Boolean)

    return [...new Set(list)]
  }, [exams, selectedClass])

  const classStudents = students.filter((student) => {
    const selectedClassName = classes.find(
      (item) => String(item.id) === String(selectedClass)
    )?.className

    return (
      selectedClassName &&
      String(student.admissionClass || '').toLowerCase() ===
        selectedClassName.toLowerCase()
    )
  })

  const filteredStudents = classStudents.filter((student) => {
    const name = student.studentName || ''
    const admissionNumber = student.admissionNumber || ''

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      String(admissionNumber).toLowerCase().includes(search.toLowerCase())
    )
  })

  const getStudentMarks = (studentId) => {
    return marks.find(
      (item) =>
        String(item.studentId) === String(studentId) &&
        String(item.examId) === String(selectedExam) &&
        item.subject === selectedSubject
    )
  }

  const saveStudentMarks = (student, obtainedMarks) => {
    const totalMarks = Number(currentExam?.totalMarks || 0)
    const obtained = Number(obtainedMarks)

    if (!currentExam || !selectedSubject) {
      setMessage('Please select exam and subject.')
      return
    }

    if (obtainedMarks === '' || !Number.isFinite(obtained)) {
      setMessage('Please enter valid obtained marks.')
      return
    }

    if (obtained < 0 || obtained > totalMarks) {
      setMessage(`Marks must be between 0 and ${totalMarks}.`)
      return
    }

    const existing = marks.find(
      (item) =>
        String(item.studentId) === String(student.id) &&
        String(item.examId) === String(selectedExam) &&
        item.subject === selectedSubject
    )

    let updatedMarks

    if (existing) {
      updatedMarks = marks.map((item) =>
        item.id === existing.id
          ? {
              ...item,
              obtainedMarks: obtained,
              totalMarks,
              status: 'submitted',
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    } else {
      updatedMarks = [
        ...marks,
        {
          id: Date.now() + Math.random(),
          studentId: student.id,
          studentName: student.studentName,
          admissionNumber: student.admissionNumber,
          classId: selectedClass,
          examId: selectedExam,
          examName: currentExam.examName,
          subject: selectedSubject,
          obtainedMarks: obtained,
          totalMarks,
          status: 'submitted',
          createdAt: new Date().toISOString(),
        },
      ]
    }

    localStorage.setItem(MARKS_KEY, JSON.stringify(updatedMarks))
    setMarks(updatedMarks)
    setMessage(`${student.studentName} marks saved successfully.`)
  }

  const saveAllMarks = () => {
    if (!selectedExam || !selectedClass || !selectedSubject) {
      setMessage('Please select class, exam and subject first.')
      return
    }

    setMessage('Marks are saved individually using the Save button.')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          {isUrdu ? 'مارکس مینجمنٹ' : 'Marks Management'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Enter and manage student subject-wise examination marks.
        </p>
      </div>

      {message && (
        <div className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Select Class
          </label>
          <select
            value={selectedClass}
            onChange={(e) => {
              setSelectedClass(e.target.value)
              setSelectedExam('')
              setSelectedSubject('')
              setMessage('')
            }}
            className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-500"
          >
            <option value="">Choose Class</option>
            {classes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.className}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Select Examination
          </label>
          <select
            value={selectedExam}
            onChange={(e) => {
              setSelectedExam(e.target.value)
              setSelectedSubject('')
              setMessage('')
            }}
            className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-500"
          >
            <option value="">Choose Exam</option>
            {exams
              .filter(
                (exam) => String(exam.classId) === String(selectedClass)
              )
              .map((exam) => (
                <option key={exam.id} value={exam.id}>
                  {exam.examName}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Select Subject
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-500"
          >
            <option value="">Choose Subject</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5">
          <FiUsers className="mb-3 text-2xl text-blue-600" />
          <p className="text-sm text-gray-500">Total Students</p>
          <h2 className="text-2xl font-bold text-gray-800">
            {classStudents.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <FiBookOpen className="mb-3 text-2xl text-purple-600" />
          <p className="text-sm text-gray-500">Total Marks</p>
          <h2 className="text-2xl font-bold text-gray-800">
            {currentExam?.totalMarks || 0}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <FiClipboard className="mb-3 text-2xl text-green-600" />
          <p className="text-sm text-gray-500">Marks Entered</p>
          <h2 className="text-2xl font-bold text-gray-800">
            {
              marks.filter(
                (item) =>
                  String(item.examId) === String(selectedExam) &&
                  item.subject === selectedSubject
              ).length
            }
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-800">Student Marks Entry</h2>
            <p className="text-sm text-gray-500">
              Enter obtained marks for each student.
            </p>
          </div>

          <div className="relative">
            <FiSearch className="absolute left-3 top-3.5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student..."
              className="w-full rounded-xl border py-2.5 pl-10 pr-3 outline-none focus:border-blue-500 sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-gray-50 text-sm text-gray-600">
              <tr>
                <th className="p-4">Student</th>
                <th className="p-4">Admission No.</th>
                <th className="p-4">Total Marks</th>
                <th className="p-4">Obtained Marks</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredStudents.map((student) => {
                const saved = getStudentMarks(student.id)

                return (
                  <tr key={student.id}>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {student.photo ? (
                          <img
                            src={student.photo}
                            alt=""
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600">
                            {(student.studentName || 'S')
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                        )}
                        <span className="font-semibold text-gray-800">
                          {student.studentName}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-sm text-gray-600">
                      {student.admissionNumber || '-'}
                    </td>

                    <td className="p-4 text-sm text-gray-600">
                      {currentExam?.totalMarks || '-'}
                    </td>

                    <td className="p-4">
                      <input
                        key={`${student.id}-${selectedExam}-${selectedSubject}-${saved?.obtainedMarks ?? ''}`}
                        type="number"
                        min="0"
                        max={currentExam?.totalMarks || 0}
                        defaultValue={saved?.obtainedMarks ?? ''}
                        disabled={!selectedExam || !selectedSubject}
                        id={`marks-${student.id}`}
                        placeholder="Enter marks"
                        className="w-28 rounded-lg border p-2 outline-none focus:border-blue-500 disabled:bg-gray-100"
                      />
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => {
                          const input = document.getElementById(
                            `marks-${student.id}`
                          )
                          saveStudentMarks(student, input?.value ?? '')
                        }}
                        disabled={!selectedExam || !selectedSubject}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <FiSave />
                        Save
                      </button>
                    </td>
                  </tr>
                )
              })}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-10 text-center text-gray-500">
                    {!selectedClass
                      ? 'Please select a class first.'
                      : !selectedExam
                        ? 'Please select an examination.'
                        : !selectedSubject
                          ? 'Please select a subject.'
                          : 'No students found in this class.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default MarksManagement
