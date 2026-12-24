
import { useEffect, useMemo, useState } from 'react'
import {
  FiPlus,
  FiSearch,
  FiPrinter,
  FiEye,
  FiTrash2,
  FiUser,
  FiCalendar,
  FiDollarSign,
  FiFileText,
  FiX,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'

const STUDENTS_KEY = 'babUlIlmStudents'
const FEES_KEY = 'babUlIlmFees'
const FINE_PER_DAY = 10

const defaultCategories = [
  { key: 'tuition', label: 'Monthly Tuition Fee' },
  { key: 'admission', label: 'Admission Fee' },
  { key: 'exam', label: 'Examination Fee' },
  { key: 'computer', label: 'Computer Fee' },
  { key: 'transport', label: 'Transport Fee' },
  { key: 'other', label: 'Other Charges' },
]

const today = () => new Date().toLocaleDateString('en-CA')

const money = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString('en-PK')}`

function getFine(lastDate, finePerDay = FINE_PER_DAY) {
  if (!lastDate) return 0

  const due = new Date(`${lastDate}T00:00:00`)
  const now = new Date(`${today()}T00:00:00`)

  const days = Math.max(
    0,
    Math.floor((now - due) / (1000 * 60 * 60 * 24))
  )

  return days * Number(finePerDay)
}

function getStatus(total, paid) {
  if (paid >= total && total > 0) return 'Paid'
  if (paid > 0) return 'Partial'
  return 'Unpaid'
}

function getUpdatedRecord(record) {
  const categoriesTotal = (record.categories || []).reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  )

  const fine = getFine(
    record.lastDate || record.dueDate,
    record.finePerDay || FINE_PER_DAY
  )

  const total = categoriesTotal + fine

  return {
    ...record,
    fine,
    total,
    status: getStatus(total, Number(record.paid || 0)),
  }
}

function FeeCopy({ record, copyType }) {
  const categories = record.categories || []

  return (
    <div className="fee-copy min-w-0 bg-white p-4 text-gray-900">
      <div className="flex items-start justify-between gap-2 border-b-2 border-gray-800 pb-3">
        <div>
          <h2 className="text-xl font-extrabold tracking-wide">
            BAB-UL-ILM
          </h2>
          <p className="text-[9px] font-semibold tracking-widest text-gray-600">
            SCHOOL MANAGEMENT SYSTEM
          </p>
          <p className="mt-2 inline-block rounded bg-gray-100 px-2 py-1 text-[10px] font-bold">
            {copyType}
          </p>
        </div>

        <div className="text-right">
          <h3 className="text-sm font-bold">FEE CHALLAN</h3>
          <p className="mt-1 text-[9px] text-gray-600">
            {record.challanNumber}
          </p>
          <p className="text-[9px] text-gray-600">
            {record.month}
          </p>
        </div>
      </div>

      <div className="my-3 flex items-center gap-3">
        {record.studentPhoto ? (
          <img
            src={record.studentPhoto}
            alt="Student"
            className="h-20 w-16 rounded border border-gray-300 object-cover"
          />
        ) : (
          <div className="flex h-20 w-16 items-center justify-center rounded border border-gray-300 bg-gray-100">
            <FiUser size={25} />
          </div>
        )}

        <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-2 gap-y-3 text-[10px]">
          <div>
            <p className="text-gray-500">Student Name</p>
            <p className="break-words font-bold">{record.studentName}</p>
          </div>
          <div>
            <p className="text-gray-500">Father Name</p>
            <p className="break-words font-bold">{record.fatherName}</p>
          </div>
          <div>
            <p className="text-gray-500">Admission Number</p>
            <p className="break-words font-bold">{record.admissionNumber}</p>
          </div>
          <div>
            <p className="text-gray-500">Class</p>
            <p className="font-bold">{record.admissionClass}</p>
          </div>
        </div>
      </div>

      <div className="mb-3 grid grid-cols-3 gap-1 rounded bg-gray-50 p-2 text-[9px]">
        <div>
          <p className="text-gray-500">Issue Date</p>
          <p className="mt-1 font-bold">{record.issueDate}</p>
        </div>
        <div>
          <p className="text-gray-500">Due Date</p>
          <p className="mt-1 font-bold">{record.dueDate}</p>
        </div>
        <div>
          <p className="text-gray-500">Last Date</p>
          <p className="mt-1 font-bold">{record.lastDate || record.dueDate}</p>
        </div>
      </div>

      <table className="w-full border-collapse text-[9px]">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-1.5 text-left">
              Description
            </th>
            <th className="w-24 border border-gray-300 p-1.5 text-right">
              Amount
            </th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category.key}>
              <td className="border border-gray-300 p-1.5">
                {category.label}
              </td>
              <td className="border border-gray-300 p-1.5 text-right">
                {money(category.amount)}
              </td>
            </tr>
          ))}

          <tr>
            <td className="border border-gray-300 p-1.5">
              Late Fine
            </td>
            <td className="border border-gray-300 p-1.5 text-right">
              {money(record.fine)}
            </td>
          </tr>

          <tr className="bg-gray-100 font-bold">
            <td className="border border-gray-300 p-1.5">
              Total Payable
            </td>
            <td className="border border-gray-300 p-1.5 text-right">
              {money(record.total)}
            </td>
          </tr>

          <tr>
            <td className="border border-gray-300 p-1.5">
              Paid Amount
            </td>
            <td className="border border-gray-300 p-1.5 text-right">
              {money(record.paid)}
            </td>
          </tr>

          <tr className="font-bold">
            <td className="border border-gray-300 p-1.5">
              Remaining Balance
            </td>
            <td className="border border-gray-300 p-1.5 text-right">
              {money(Math.max(0, record.total - record.paid))}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3 flex justify-between gap-2 text-[9px]">
        <div>
          <p className="font-bold">Payment Status</p>
          <p className="mt-1">{record.status}</p>
        </div>

        <div className="text-right">
          <p className="font-bold">Cashier / Principal Signature</p>
          <div className="mt-6 w-28 border-b border-gray-500" />
        </div>
      </div>

      <div className="mt-3 border-t border-gray-300 pt-2 text-[9px]">
        <p className="mb-1 font-extrabold tracking-wide">
          IMPORTANT INSTRUCTIONS
        </p>
        <p>
          1. The fee must be paid on or before the due date mentioned on the challan.
        </p>
        <p className="mt-1">
          2. A late fee of Rs. 10 per day will be charged after the last date.
        </p>
        <p className="mt-1">
          3. Please ensure timely payment to avoid additional late charges.
        </p>
      </div>

      <p className="mt-2 text-center text-[8px] text-gray-500">
        Please keep this challan as your payment record.
      </p>
    </div>
  )
}

function Fees() {
  const { isUrdu } = useLanguage()

  const [students, setStudents] = useState([])
  const [records, setRecords] = useState([])
  const [selectedStudent, setSelectedStudent] = useState('')
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toLocaleString('en-US', {
      month: 'long',
      year: 'numeric',
    })
  )
  const [issueDate, setIssueDate] = useState(today())
  const [dueDate, setDueDate] = useState('')
  const [lastDate, setLastDate] = useState('')
  const [paidAmount, setPaidAmount] = useState(0)

  const [categoryAmounts, setCategoryAmounts] = useState({
    tuition: 0,
    admission: 0,
    exam: 0,
    computer: 0,
    transport: 0,
    other: 0,
  })

  const [search, setSearch] = useState('')
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [message, setMessage] = useState('')

  const t = {
    title: isUrdu ? 'فیس مینجمنٹ' : 'Fee Management',
    subtitle: isUrdu
      ? 'طلباء کی فیس اور چالان کا ریکارڈ'
      : 'Manage student fees and fee challans',
    add: isUrdu ? 'نیا فیس چالان' : 'Create Fee Challan',
    total: isUrdu ? 'کل فیس' : 'Total Fee',
    collected: isUrdu ? 'وصول شدہ فیس' : 'Collected Fees',
    pending: isUrdu ? 'باقی فیس' : 'Pending Fees',
    students: isUrdu ? 'کل چالان' : 'Total Challans',
    student: isUrdu ? 'طالب علم منتخب کریں' : 'Select Student',
    month: isUrdu ? 'فیس کا مہینہ' : 'Fee Month',
    issue: isUrdu ? 'اجراء کی تاریخ' : 'Issue Date',
    due: isUrdu ? 'آخری تاریخ' : 'Due Date',
    last: isUrdu ? 'فائنل تاریخ' : 'Last Date',
    paid: isUrdu ? 'ادا شدہ رقم' : 'Paid Amount',
    categories: isUrdu ? 'فیس کی اقسام' : 'Fee Categories',
    generate: isUrdu ? 'چالان بنائیں' : 'Generate Challan',
    cancel: isUrdu ? 'منسوخ کریں' : 'Cancel',
    search: isUrdu ? 'طالب علم یا چالان تلاش کریں' : 'Search student or challan',
    name: isUrdu ? 'طالب علم' : 'Student',
    admission: isUrdu ? 'داخلہ نمبر' : 'Admission Number',
    amount: isUrdu ? 'کل رقم' : 'Total Amount',
    status: isUrdu ? 'حیثیت' : 'Status',
    action: isUrdu ? 'ایکشن' : 'Action',
    view: isUrdu ? 'دیکھیں' : 'View',
    noRecords: isUrdu ? 'کوئی فیس ریکارڈ موجود نہیں' : 'No fee records found',
    success: isUrdu ? 'چالان محفوظ ہوگیا' : 'Fee challan saved successfully',
  }

  useEffect(() => {
    const savedStudents = JSON.parse(
      localStorage.getItem(STUDENTS_KEY) || '[]'
    )
    const savedRecords = JSON.parse(
      localStorage.getItem(FEES_KEY) || '[]'
    )

    setStudents(Array.isArray(savedStudents) ? savedStudents : [])
    setRecords(Array.isArray(savedRecords) ? savedRecords : [])
  }, [])

  const student = students.find(
    (item) => item.admissionNumber === selectedStudent
  )

  const categoryTotal = Object.values(categoryAmounts).reduce(
    (sum, amount) => sum + Number(amount || 0),
    0
  )

  const grandTotal = categoryTotal

  const selectedRecordView = selectedRecord
    ? getUpdatedRecord(selectedRecord)
    : null

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase()

      return (
        record.studentName?.toLowerCase().includes(query) ||
        record.admissionNumber?.toLowerCase().includes(query) ||
        record.challanNumber?.toLowerCase().includes(query)
      )
    })
  }, [records, search])

  const totals = records.reduce(
    (result, record) => {
      const updated = getUpdatedRecord(record)

      result.total += Number(updated.total || 0)
      result.paid += Number(updated.paid || 0)
      result.pending += Math.max(
        0,
        Number(updated.total || 0) - Number(updated.paid || 0)
      )

      return result
    },
    { total: 0, paid: 0, pending: 0 }
  )

  const updateCategory = (key, value) => {
    setCategoryAmounts((previous) => ({
      ...previous,
      [key]: value,
    }))
  }

  const resetForm = () => {
    setSelectedStudent('')
    setPaidAmount(0)
    setCategoryAmounts({
      tuition: 0,
      admission: 0,
      exam: 0,
      computer: 0,
      transport: 0,
      other: 0,
    })
    setShowForm(false)
  }

  const generateChallan = (e) => {
    e.preventDefault()

    if (!student) {
      setMessage('Please select a student.')
      return
    }

    if (!dueDate || !issueDate) {
      setMessage('Please enter issue and due dates.')
      return
    }

    if (new Date(dueDate) < new Date(issueDate)) {
      setMessage('Due date cannot be before issue date.')
      return
    }

    if (lastDate && new Date(lastDate) < new Date(dueDate)) {
      setMessage('Last date cannot be before due date.')
      return
    }

    if (categoryTotal <= 0) {
      setMessage('Please enter at least one fee category amount.')
      return
    }

    const paid = Number(paidAmount || 0)
    const total = categoryTotal

    if (paid < 0 || paid > total) {
      setMessage('Paid amount must be between zero and total payable.')
      return
    }

    const existingNumber = records.length + 1

    const categories = defaultCategories
      .map((category) => ({
        ...category,
        amount: Number(categoryAmounts[category.key] || 0),
      }))
      .filter((category) => category.amount > 0)

    const newRecord = {
      id: `${Date.now()}`,
      challanNumber: `BUI-FEE-${new Date().getFullYear()}-${String(existingNumber).padStart(4, '0')}`,
      studentName: student.studentName,
      fatherName: student.fatherName,
      admissionNumber: student.admissionNumber,
      admissionClass: student.admissionClass,
      studentPhoto: student.photo || '',
      month: selectedMonth,
      issueDate,
      dueDate,
      lastDate: lastDate || dueDate,
      finePerDay: FINE_PER_DAY,
      fine: 0,
      categories,
      total,
      paid,
      status: getStatus(total, paid),
      createdAt: new Date().toISOString(),
    }

    const updatedRecords = [newRecord, ...records]

    localStorage.setItem(FEES_KEY, JSON.stringify(updatedRecords))
    setRecords(updatedRecords)
    setSelectedRecord(newRecord)
    setMessage(t.success)
    resetForm()
  }

  const deleteRecord = (id) => {
    if (!window.confirm('Are you sure you want to delete this fee record?')) {
      return
    }

    const updatedRecords = records.filter((record) => record.id !== id)

    localStorage.setItem(FEES_KEY, JSON.stringify(updatedRecords))
    setRecords(updatedRecords)

    if (selectedRecord?.id === id) {
      setSelectedRecord(null)
    }
  }

  const printChallan = () => {
    window.print()
  }

  return (
    <div dir={isUrdu ? 'rtl' : 'ltr'} className="space-y-6">
      <style>{`
        .fee-input {
          width: 100%;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 11px 12px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .fee-input:focus {
          border-color: #f59e0b;
        }

        @media print {
          @page {
            size: A4 landscape;
            margin: 7mm;
          }

          html, body {
            width: 100%;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          body * {
            visibility: hidden !important;
          }

          #fee-print-area,
          #fee-print-area * {
            visibility: visible !important;
          }

          #fee-print-area {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 190mm;
            background: white;
          }

          .fee-copy {
            width: 100%;
            height: 190mm;
            overflow: hidden;
            padding: 3mm 4mm !important;
            font-size: 9px !important;
            box-sizing: border-box;
            break-inside: avoid;
          }

          .fee-copy:first-child {
            border-right: 1px dashed #555;
          }

          .fee-copy:last-child {
            border-left: 0;
          }

          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
          <p className="mt-1 text-sm text-gray-500">{t.subtitle}</p>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm)
            setMessage('')
          }}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-gray-950 hover:bg-amber-400"
        >
          <FiPlus />
          {t.add}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 no-print">
        <Summary
          title={t.total}
          value={money(totals.total)}
          icon={<FiFileText />}
          color="text-blue-600 bg-blue-50"
        />
        <Summary
          title={t.collected}
          value={money(totals.paid)}
          icon={<FiDollarSign />}
          color="text-green-600 bg-green-50"
        />
        <Summary
          title={t.pending}
          value={money(totals.pending)}
          icon={<FiCalendar />}
          color="text-red-600 bg-red-50"
        />
        <Summary
          title={t.students}
          value={records.length}
          icon={<FiUser />}
          color="text-amber-600 bg-amber-50"
        />
      </div>

      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700 no-print">
          {message}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={generateChallan}
          className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm no-print md:p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">{t.add}</h2>
            <button type="button" onClick={resetForm}>
              <FiX size={21} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label={t.student}>
              <select
                required
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
                className="fee-input"
              >
                <option value="">Select Student</option>
                {students.map((item) => (
                  <option
                    key={item.admissionNumber}
                    value={item.admissionNumber}
                  >
                    {item.studentName} - {item.admissionNumber}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label={t.month}>
              <input
                required
                type="month"
                value={(() => {
                  const [monthName, year] = selectedMonth.split(' ')
                  const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth()
                  return `${year}-${String(monthIndex + 1).padStart(2, '0')}`
                })()}
                onChange={(e) => {
                  const date = new Date(`${e.target.value}-01`)
                  setSelectedMonth(
                    date.toLocaleString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })
                  )
                }}
                className="fee-input"
              />
            </FormField>

            <FormField label={t.issue}>
              <input
                required
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="fee-input"
              />
            </FormField>

            <FormField label={t.due}>
              <input
                required
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="fee-input"
              />
            </FormField>

            <FormField label={t.last}>
              <input
                type="date"
                value={lastDate}
                min={dueDate}
                onChange={(e) => setLastDate(e.target.value)}
                className="fee-input"
              />
            </FormField>

            <FormField label="Late Fine">
              <div className="fee-input flex items-center justify-between bg-gray-50">
                <span>Rs. 10 per day</span>
                <span className="font-semibold text-amber-700">Fixed</span>
              </div>
              <p className="mt-1 text-xs text-gray-400">
                Fine starts after the last date.
              </p>
            </FormField>
          </div>

          {student && (
            <div className="flex items-center gap-4 rounded-xl border border-amber-100 bg-amber-50 p-4">
              {student.photo ? (
                <img
                  src={student.photo}
                  alt=""
                  className="h-16 w-16 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-amber-600">
                  <FiUser size={25} />
                </div>
              )}

              <div>
                <p className="font-bold text-gray-800">{student.studentName}</p>
                <p className="text-sm text-gray-600">{student.fatherName}</p>
                <p className="text-xs text-gray-500">
                  {student.admissionNumber} · {student.admissionClass}
                </p>
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-3 font-bold text-gray-800">{t.categories}</h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {defaultCategories.map((category) => (
                <FormField key={category.key} label={category.label}>
                  <input
                    type="number"
                    min="0"
                    value={categoryAmounts[category.key]}
                    onChange={(e) =>
                      updateCategory(category.key, e.target.value)
                    }
                    className="fee-input"
                    placeholder="Enter amount"
                  />
                </FormField>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label={t.paid}>
              <input
                type="number"
                min="0"
                value={paidAmount}
                onChange={(e) => setPaidAmount(e.target.value)}
                className="fee-input"
              />
            </FormField>

            <div className="rounded-xl bg-gray-50 p-4">
              <div className="flex justify-between text-sm">
                <span>Category Total</span>
                <strong>{money(categoryTotal)}</strong>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span>Late Fine</span>
                <strong>{money(0)}</strong>
              </div>
              <div className="mt-3 flex justify-between border-t border-gray-200 pt-3 font-bold">
                <span>Grand Total</span>
                <span className="text-amber-700">{money(grandTotal)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span>Remaining</span>
                <strong>
                  {money(Math.max(0, grandTotal - Number(paidAmount || 0)))}
                </strong>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600"
            >
              {t.cancel}
            </button>

            <button
              type="submit"
              className="rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-gray-950 hover:bg-amber-400"
            >
              {t.generate}
            </button>
          </div>
        </form>
      )}

      {!selectedRecord && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm no-print">
          <div className="border-b border-gray-100 p-4">
            <h2 className="font-bold text-gray-800">Fee Records</h2>
            <div className="relative mt-3 max-w-sm">
              <FiSearch className="absolute left-3 top-3.5 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.search}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="p-4">{t.name}</th>
                  <th className="p-4">{t.admission}</th>
                  <th className="p-4">Month</th>
                  <th className="p-4">{t.amount}</th>
                  <th className="p-4">{t.status}</th>
                  <th className="p-4">{t.action}</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredRecords.length ? (
                  filteredRecords.map((record) => {
                    const updated = getUpdatedRecord(record)

                    return (
                      <tr key={record.id} className="hover:bg-gray-50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {record.studentPhoto ? (
                              <img
                                src={record.studentPhoto}
                                alt=""
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                                <FiUser />
                              </div>
                            )}
                            <div>
                              <p className="text-sm font-semibold text-gray-800">
                                {record.studentName}
                              </p>
                              <p className="text-xs text-gray-400">
                                {record.fatherName}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="p-4 text-sm text-gray-600">
                          {record.admissionNumber}
                        </td>
                        <td className="p-4 text-sm text-gray-600">
                          {record.month}
                        </td>
                        <td className="p-4 text-sm font-bold text-gray-800">
                          {money(updated.total)}
                        </td>
                        <td className="p-4">
                          <Status status={updated.status} />
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedRecord(record)}
                              title={t.view}
                              className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                            >
                              <FiEye />
                            </button>
                            <button
                              onClick={() => deleteRecord(record.id)}
                              title="Delete"
                              className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="p-12 text-center text-sm text-gray-500">
                      {t.noRecords}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedRecord && (
        <div className="space-y-4 no-print">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Fee Challan Preview
              </h2>
              <p className="text-sm text-gray-500">
                {selectedRecord.challanNumber}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold"
              >
                Back
              </button>
              <button
                onClick={printChallan}
                className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-gray-950"
              >
                <FiPrinter />
                Print / Download PDF
              </button>
            </div>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-2 md:gap-0 md:p-5">
            <div className="min-w-0 md:border-r md:border-dashed md:border-gray-400 md:pr-4">
              <FeeCopy
                record={selectedRecordView}
                copyType="STUDENT COPY"
              />
            </div>
            <div className="min-w-0 md:pl-4">
              <FeeCopy
                record={selectedRecordView}
                copyType="SCHOOL COPY"
              />
            </div>
          </div>
        </div>
      )}

      {selectedRecord && (
        <div id="fee-print-area" className="hidden">
          <FeeCopy
            record={selectedRecordView}
            copyType="STUDENT COPY"
          />
          <FeeCopy
            record={selectedRecordView}
            copyType="SCHOOL COPY"
          />
        </div>
      )}
    </div>
  )
}

function Summary({ title, value, icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-lg font-bold text-gray-800">{value}</h3>
        </div>
        <div className={`rounded-xl p-3 text-xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      {children}
    </div>
  )
}

function Status({ status }) {
  const styles = {
    Paid: 'bg-green-50 text-green-700',
    Unpaid: 'bg-red-50 text-red-700',
    Partial: 'bg-amber-50 text-amber-700',
  }

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${styles[status] || styles.Unpaid}`}>
      {status}
    </span>
  )
}

export default Fees
