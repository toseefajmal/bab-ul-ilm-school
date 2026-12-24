
import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext()

const translations = {
  en: {
    dashboard: 'Dashboard',
    mainMenu: 'Main Menu',
    admissions: 'Admissions',
    students: 'Students',
    attendance: 'Attendance',
    fees: 'Fee Management',
    teachers: 'Teachers & Staff',
    classes: 'Classes & Subjects',
    examinations: 'Examinations',
    reports: 'Reports',
    settings: 'Settings',
    logout: 'Logout',
    search: 'Search...',
    administrator: 'Administrator',

    overview: 'Dashboard Overview',
    welcome: 'Here is what is happening in your school today.',
    welcomeAdmin: 'Welcome back, Administrator',
    addStudent: 'Add New Student',

    totalStudents: 'Total Students',
    totalTeachers: 'Total Teachers',
    feeCollection: 'Fee Collection',
    totalClasses: 'Total Classes',

    enrollment: 'Student Enrollment',
    monthlyEnrollment: 'Monthly enrollment overview',

    todayAttendance: "Today's Attendance",
    attendanceSummary: 'Student attendance summary',
    present: 'Present',
    absent: 'Absent',

    recentAdmissions: 'Recent Admissions',
    latestRegistrations: 'Latest student registrations',
    studentName: 'Student Name',
    class: 'Class',
    admissionDate: 'Admission Date',
    status: 'Status',
    approved: 'Approved',
    pending: 'Pending',
    viewAll: 'View All',

    jan: 'Jan',
    feb: 'Feb',
    mar: 'Mar',
    apr: 'Apr',
    may: 'May',
    jun: 'Jun',
    jul: 'Jul',
    december: 'Dec',
  },

  ur: {
    dashboard: 'ڈیش بورڈ',
    mainMenu: 'مرکزی مینو',
    admissions: 'داخلہ جات',
    students: 'طلباء',
    attendance: 'حاضری',
    fees: 'فیس مینجمنٹ',
    teachers: 'اساتذہ اور عملہ',
    classes: 'کلاسز اور مضامین',
    examinations: 'امتحانات',
    reports: 'رپورٹس',
    settings: 'ترتیبات',
    logout: 'لاگ آؤٹ',
    search: 'تلاش کریں...',
    administrator: 'ایڈمنسٹریٹر',

    overview: 'ڈیش بورڈ کا جائزہ',
    welcome: 'آج آپ کے اسکول میں ہونے والی سرگرمیوں کی تفصیل۔',
    welcomeAdmin: 'خوش آمدید، ایڈمنسٹریٹر',
    addStudent: 'نیا طالب علم شامل کریں',

    totalStudents: 'کل طلباء',
    totalTeachers: 'کل اساتذہ',
    feeCollection: 'فیس کی وصولی',
    totalClasses: 'کل کلاسز',

    enrollment: 'طلباء کے داخلے',
    monthlyEnrollment: 'ماہانہ داخلوں کی تفصیل',

    todayAttendance: 'آج کی حاضری',
    attendanceSummary: 'طلباء کی حاضری کا خلاصہ',
    present: 'حاضر',
    absent: 'غیر حاضر',

    recentAdmissions: 'حالیہ داخلے',
    latestRegistrations: 'نئے طلباء کی رجسٹریشن',
    studentName: 'طالب علم کا نام',
    class: 'جماعت',
    admissionDate: 'داخلے کی تاریخ',
    status: 'حیثیت',
    approved: 'منظور شدہ',
    pending: 'زیرِ التواء',
    viewAll: 'تمام دیکھیں',

    jan: 'جنوری',
    feb: 'فروری',
    mar: 'مارچ',
    apr: 'اپریل',
    may: 'مئی',
    jun: 'جون',
    jul: 'جولائی',
    december: 'دسمبر',
  },
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  const isUrdu = language === 'ur'

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = isUrdu ? 'rtl' : 'ltr'
  }, [language, isUrdu])

  const t = (key) => translations[language][key] || key

  const changeLanguage = (lang) => {
    if (lang === 'en' || lang === 'ur') {
      setLanguage(lang)
    }
  }

  return (
    <LanguageContext.Provider
      value={{ language, isUrdu, t, changeLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
