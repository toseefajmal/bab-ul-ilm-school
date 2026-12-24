
import { useEffect, useMemo, useState } from 'react'
import {
  FiAward,
  FiCheckCircle,
  FiEye,
  FiPrinter,
  FiSearch,
  FiSend,
  FiUsers,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'

const STUDENT_KEY = 'babUlIlmStudents'
const EXAM_KEY = 'babUlIlmExaminations'
const MARKS_KEY = 'babUlIlmMarks'
const RESULT_KEY = 'babUlIlmResults'
const CLASS_KEY = 'babUlIlmClasses'

function readData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

function getGrade(percentage) {
  if (percentage >= 90) return 'A+'
  if (percentage >= 80) return 'A'
  if (percentage >= 70) return 'B'
  if (percentage >= 60) return 'C'
  if (percentage >= 50) return 'D'
  return 'F'
}

function getCompliment(percentage) {
  if (percentage >= 90) {
    return 'Outstanding performance! You have worked exceptionally hard. Keep shining!'
  }

  if (percentage >= 80) {
    return 'Excellent work! Your dedication and effort are clearly reflected in your result.'
  }

  if (percentage >= 70) {
    return 'Very good effort! Keep learning and continue improving your performance.'
  }

  if (percentage >= 60) {
    return 'Good effort! With more practice, you can achieve even better results.'
  }

  if (percentage >= 50) {
    return 'You have passed. Keep working hard and focus on improving your weak areas.'
  }

  return 'Do not lose hope. Keep practicing, work harder and aim for better results next time.'
}

function ResultManagement() {
  const { isUrdu } = useLanguage()

  const [students, setStudents] = useState([])
  const [exams, setExams] = useState([])
  const [classes, setClasses] = useState([])
  const [marks, setMarks] = useState([])
  const [results, setResults] = useState([])

  const [selectedExam, setSelectedExam] = useState('')
  const [search, setSearch] = useState('')
  const [selectedResult, setSelectedResult] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setStudents(readData(STUDENT_KEY))
    setExams(readData(EXAM_KEY))
    setClasses(readData(CLASS_KEY))
    setMarks(readData(MARKS_KEY))
    setResults(readData(RESULT_KEY))
  }, [])

  const currentExam = exams.find(
    (exam) => String(exam.id) === String(selectedExam)
  )

  const className = classes.find(
    (item) => String(item.id) === String(currentExam?.classId)
  )?.className || ''

  const examResults = useMemo(() => {
    if (!selectedExam) return []

    const examMarks = marks.filter(
      (item) => String(item.examId) === String(selectedExam)
    )

    const studentIds = [...new Set(examMarks.map((item) => String(item.studentId)))]

    return studentIds.map((studentId) => {
      const student = students.find(
        (item) => String(item.id) === studentId
      )

      const studentMarks = examMarks.filter(
        (item) => String(item.studentId) === studentId
      )

      const obtained = studentMarks.reduce(
        (sum, item) => sum + Number(item.obtainedMarks || 0),
        0
      )

      const total = studentMarks.reduce(
        (sum, item) => sum + Number(item.totalMarks || 0),
        0
      )

      const percentage = total > 0 ? (obtained / total) * 100 : 0

      const passed = studentMarks.every(
        (item) =>
          Number(item.obtainedMarks || 0) >=
          Number(currentExam?.passingMarks || 0)
      )

      const existingResult = results.find(
        (item) =>
          String(item.studentId) === studentId &&
          String(item.examId) === String(selectedExam)
      )

      return {
        student,
        studentId,
        studentMarks,
        obtained,
        total,
        percentage,
        grade: getGrade(percentage),
        status: passed ? 'Pass' : 'Fail',
        compliment: getCompliment(percentage),
        published: existingResult?.published || false,
        existingResult,
      }
    }).filter((item) => item.student)
  }, [selectedExam, marks, students, currentExam, results])

  const rankedResults = useMemo(() => {
    const sorted = [...examResults].sort(
      (a, b) => b.percentage - a.percentage
    )

    return sorted.map((item, index) => ({
      ...item,
      position: index + 1,
    }))
  }, [examResults])

  const filteredResults = rankedResults.filter((item) => {
    const name = item.student.studentName || ''
    const admissionNumber = item.student.admissionNumber || ''

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      String(admissionNumber).toLowerCase().includes(search.toLowerCase())
    )
  })

  const publishResult = (result) => {
    if (!result.studentMarks.length) return

    const record = {
      id: result.existingResult?.id || Date.now() + Math.random(),
      studentId: result.studentId,
      studentName: result.student.studentName,
      fatherName: result.student.fatherName,
      admissionNumber: result.student.admissionNumber,
      photo: result.student.photo || '',
      className,
      examId: selectedExam,
      examName: currentExam?.examName || '',
      examDate: currentExam?.examDate || '',
      subjects: result.studentMarks.map((item) => ({
        subject: item.subject,
        totalMarks: Number(item.totalMarks || 0),
        obtainedMarks: Number(item.obtainedMarks || 0),
      })),
      totalMarks: result.total,
      obtainedMarks: result.obtained,
      percentage: Number(result.percentage.toFixed(2)),
      grade: result.grade,
      status: result.status,
      position: result.position,
      compliment: result.compliment,
      published: true,
      publishedAt: new Date().toISOString(),
    }

    const updated = [
      ...results.filter(
        (item) =>
          !(
            String(item.studentId) === String(result.studentId) &&
            String(item.examId) === String(selectedExam)
          )
      ),
      record,
    ]

    localStorage.setItem(RESULT_KEY, JSON.stringify(updated))
    setResults(updated)
    setMessage(`Result published for ${result.student.studentName}.`)
  }

  const unpublishResult = (result) => {
    const updated = results.map((item) =>
      String(item.studentId) === String(result.studentId) &&
      String(item.examId) === String(selectedExam)
        ? { ...item, published: false }
        : item
    )

    localStorage.setItem(RESULT_KEY, JSON.stringify(updated))
    setResults(updated)
    setMessage(`Result unpublished for ${result.student.studentName}.`)
  }

  const printResult = (result) => {
    setSelectedResult(result)

    setTimeout(() => {
      window.print()
    }, 200)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {isUrdu ? 'ریزلٹ مینجمنٹ' : 'Result Management'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review marks, calculate results and publish student result cards.
          </p>
        </div>
      </div>

      {message && (
        <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Select Examination
        </label>

        <select
          value={selectedExam}
          onChange={(e) => {
            setSelectedExam(e.target.value)
            setSelectedResult(null)
            setMessage('')
          }}
          className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-500 md:max-w-md"
        >
          <option value="">Choose Examination</option>
          {exams.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.examName} - {exam.subject}
            </option>
          ))}
        </select>

        {currentExam && (
          <p className="mt-3 text-sm text-gray-500">
            Class: {className || 'Not assigned'} | Exam: {currentExam.examName}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5">
          <FiUsers className="mb-3 text-2xl text-blue-600" />
          <p className="text-sm text-gray-500">Students with Marks</p>
          <h2 className="text-2xl font-bold text-gray-800">
            {examResults.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <FiCheckCircle className="mb-3 text-2xl text-green-600" />
          <p className="text-sm text-gray-500">Published Results</p>
          <h2 className="text-2xl font-bold text-gray-800">
            {examResults.filter((item) => item.published).length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <FiAward className="mb-3 text-2xl text-amber-500" />
          <p className="text-sm text-gray-500">Pending Results</p>
          <h2 className="text-2xl font-bold text-gray-800">
            {examResults.filter((item) => !item.published).length}
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-800">Student Results</h2>
            <p className="text-sm text-gray-500">
              Review calculated marks and publish result cards.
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
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-sm text-gray-600">
              <tr>
                <th className="p-4">Student</th>
                <th className="p-4">Obtained</th>
                <th className="p-4">Total</th>
                <th className="p-4">Percentage</th>
                <th className="p-4">Grade</th>
                <th className="p-4">Status</th>
                <th className="p-4">Result</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredResults.map((result) => (
                <tr key={result.studentId}>
                  <td className="p-4">
                    <p className="font-semibold text-gray-800">
                      {result.student.studentName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {result.student.admissionNumber || '-'}
                    </p>
                  </td>

                  <td className="p-4 text-sm">{result.obtained}</td>
                  <td className="p-4 text-sm">{result.total}</td>
                  <td className="p-4 text-sm">
                    {result.percentage.toFixed(2)}%
                  </td>
                  <td className="p-4 font-bold">{result.grade}</td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        result.status === 'Pass'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {result.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedResult(result)}
                        className="rounded-lg bg-gray-100 p-2 text-gray-700 hover:bg-gray-200"
                        title="View result"
                      >
                        <FiEye />
                      </button>

                      {result.published ? (
                        <button
                          onClick={() => unpublishResult(result)}
                          className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700"
                        >
                          Unpublish
                        </button>
                      ) : (
                        <button
                          onClick={() => publishResult(result)}
                          className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          <FiSend />
                          Publish
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredResults.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-10 text-center text-gray-500">
                    {!selectedExam
                      ? 'Please select an examination first.'
                      : 'No marks found for this examination.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedResult && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm print:hidden">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Student Result Preview
              </h2>
              <p className="text-sm text-gray-500">
                {selectedResult.student.studentName}
              </p>
            </div>

            <button
              onClick={() => printResult(selectedResult)}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FiPrinter />
              Print Result
            </button>
          </div>

          <div className="print-result-card rounded-xl border-2 border-gray-200 p-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900">
                BAB-UL-ILM
              </h1>
              <p className="mt-1 font-semibold">STUDENT RESULT CARD</p>
              <p className="text-sm text-gray-500">
                {currentExam?.examName || ''}
              </p>
            </div>

            <div className="my-5 grid grid-cols-1 gap-3 border-y py-4 text-sm sm:grid-cols-2">
              <p>
                <strong>Student:</strong>{' '}
                {selectedResult.student.studentName}
              </p>
              <p>
                <strong>Father:</strong>{' '}
                {selectedResult.student.fatherName || '-'}
              </p>
              <p>
                <strong>Admission No:</strong>{' '}
                {selectedResult.student.admissionNumber || '-'}
              </p>
              <p>
                <strong>Class:</strong> {className || '-'}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="p-3">Subject</th>
                    <th className="p-3">Total Marks</th>
                    <th className="p-3">Obtained Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedResult.studentMarks.map((item, index) => (
                    <tr key={`${item.subject}-${index}`} className="border-b">
                      <td className="p-3">{item.subject}</td>
                      <td className="p-3">{item.totalMarks}</td>
                      <td className="p-3">{item.obtainedMarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-gray-500">Total Marks</p>
                <p className="text-lg font-bold">{selectedResult.total}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Obtained</p>
                <p className="text-lg font-bold">{selectedResult.obtained}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Percentage</p>
                <p className="text-lg font-bold">
                  {selectedResult.percentage.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Grade</p>
                <p className="text-lg font-bold">{selectedResult.grade}</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-gray-50 p-4">
              <p className="font-bold">
                Result: {selectedResult.status}
              </p>
              <p className="mt-2 text-sm text-gray-700">
                {selectedResult.compliment}
              </p>
            </div>

            <div className="mt-10 flex justify-between text-sm">
              <p>Teacher Signature</p>
              <p>Principal Signature</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }

          .print-result-card,
          .print-result-card * {
            visibility: visible;
          }

          .print-result-card {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: 0 !important;
          }
        }
      `}</style>
    </div>
  )
}

export default ResultManagement
