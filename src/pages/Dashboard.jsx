
import {
  FiUsers,
  FiUserCheck,
  FiDollarSign,
  FiBookOpen,
  FiArrowUpRight,
  FiArrowDownRight,
} from 'react-icons/fi'

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

import { useLanguage } from '../context/LanguageContext'

const stats = [
  {
    title: 'totalStudents',
    value: '1,250',
    change: '+12.5%',
    icon: FiUsers,
    color: 'bg-blue-100 text-blue-600',
    positive: true,
  },
  {
    title: 'totalTeachers',
    value: '68',
    change: '+4.2%',
    icon: FiUserCheck,
    color: 'bg-green-100 text-green-600',
    positive: true,
  },
  {
    title: 'feeCollection',
    value: 'Rs. 8.5L',
    change: '+8.2%',
    icon: FiDollarSign,
    color: 'bg-amber-100 text-amber-600',
    positive: true,
  },
  {
    title: 'totalClasses',
    value: '32',
    change: '-2.1%',
    icon: FiBookOpen,
    color: 'bg-purple-100 text-purple-600',
    positive: false,
  },
]

const chartData = [
  { month: 'jan', students: 800 },
  { month: 'feb', students: 850 },
  { month: 'mar', students: 900 },
  { month: 'apr', students: 870 },
  { month: 'may', students: 1000 },
  { month: 'jun', students: 1100 },
  { month: 'jul', students: 1250 },
]

const admissions = [
  { name: 'Ali Ahmed', classNo: 5, date: '20 Dec 2026', status: 'approved' },
  { name: 'Ayesha Khan', classNo: 3, date: '19 Dec 2026', status: 'pending' },
  { name: 'Hassan Ali', classNo: 7, date: '18 Dec 2026', status: 'approved' },
  { name: 'Fatima Noor', classNo: 2, date: '17 Dec 2026', status: 'pending' },
]

function Dashboard() {
  const { t, isUrdu } = useLanguage()

  const translatedChartData = chartData.map((item) => ({
    ...item,
    month: t(item.month),
  }))

  const getAdmissionDate = (date) => {
    if (!isUrdu) return date
    return date.replace('Dec', t('december'))
  }

  const getClassName = (classNo) => {
    return isUrdu
      ? `جماعت ${classNo}`
      : `Class ${classNo}`
  }

  return (
    <div
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="min-w-0 max-w-full space-y-7"
    >
      {/* Dashboard Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-800">
            {t('overview')}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {t('welcome')}
          </p>
        </div>

        <button className="shrink-0 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-gray-950 transition hover:bg-amber-400">
          + {t('addStudent')}
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid min-w-0 max-w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon
          const ChangeIcon = item.positive
            ? FiArrowUpRight
            : FiArrowDownRight

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={23} />
                </div>

                <span
                  className={`flex items-center gap-1 text-xs font-semibold ${
                    item.positive ? 'text-green-600' : 'text-red-500'
                  }`}
                >
                  <ChangeIcon size={15} />
                  {item.change}
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500">
                {t(item.title)}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-800">
                {item.value}
              </h2>
            </div>
          )
        })}
      </div>

      {/* Charts and Attendance */}
      <div className="grid min-w-0 max-w-full grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Student Enrollment Chart */}
        <div className="min-w-0 rounded-xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-bold text-gray-800">
                {t('enrollment')}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {t('monthlyEnrollment')}
              </p>
            </div>

            <span className="shrink-0 rounded-lg bg-gray-100 px-3 py-2 text-xs text-gray-600">
              2026
            </span>
          </div>

          <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={translatedChartData}>
                <defs>
                  <linearGradient
                    id="studentGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#D9A441" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#D9A441" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  orientation={isUrdu ? 'right' : 'left'}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#D9A441"
                  strokeWidth={3}
                  fill="url(#studentGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance */}
        <div className="min-w-0 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-gray-800">
            {t('todayAttendance')}
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            {t('attendanceSummary')}
          </p>

          <div className="my-7 flex justify-center">
            <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-[14px] border-green-500 border-r-amber-400 border-b-amber-400">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800">
                  92%
                </h2>

                <p className="text-xs text-gray-500">
                  {t('present')}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="h-3 w-3 shrink-0 rounded-full bg-green-500" />
                {t('present')}
              </span>

              <strong>1,150</strong>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="h-3 w-3 shrink-0 rounded-full bg-amber-400" />
                {t('absent')}
              </span>

              <strong>100</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Admissions */}
      <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
          <div className="min-w-0">
            <h3 className="font-bold text-gray-800">
              {t('recentAdmissions')}
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              {t('latestRegistrations')}
            </p>
          </div>

          <button className="shrink-0 text-sm font-semibold text-amber-600 hover:text-amber-700">
            {t('viewAll')}
          </button>
        </div>

        <div className="max-w-full overflow-x-auto">
          <table
            className={`w-full min-w-[600px] text-sm ${
              isUrdu ? 'text-right' : 'text-left'
            }`}
          >
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">{t('studentName')}</th>
                <th className="px-5 py-4">{t('class')}</th>
                <th className="px-5 py-4">{t('admissionDate')}</th>
                <th className="px-5 py-4">{t('status')}</th>
              </tr>
            </thead>

            <tbody>
              {admissions.map((student) => (
                <tr
                  key={student.name}
                  className="border-t border-gray-100"
                >
                  <td className="px-5 py-4 font-semibold text-gray-800">
                    {student.name}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {getClassName(student.classNo)}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {getAdmissionDate(student.date)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        student.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {t(student.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
