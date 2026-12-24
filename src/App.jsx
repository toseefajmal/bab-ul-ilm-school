
import { useState, useEffect } from 'react'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'

import WebsiteNavbar from './components/WebsiteNavbar'
import WebsiteFooter from './components/WebsiteFooter'

import Home from './website/Home'
import About from './website/About'
import Academics from './website/Academics'
import AdmissionsWebsite from './website/Admissions'
import Gallery from './website/Gallery'
import Contact from './website/Contact'

import Dashboard from './pages/Dashboard'
import Admissions from './pages/Admissions'
import Students from './pages/Students'
import Attendance from './pages/Attendance'
import Fees from './pages/Fees'
import Teachers from './pages/Teachers'
import Classes from './pages/Classes'
import Timetable from './pages/Timetable'
import Examinations from './pages/Examinations'
import Reports from './pages/Reports'
import MarksManagement from './pages/MarksManagement'
import ResultManagement from './pages/ResultManagement'

import { useLanguage } from './context/LanguageContext'

import './styles/App.css'
import './styles/Website.css'

function App() {
  const [view, setView] = useState('website')
  const [websitePage, setWebsitePage] = useState('home')

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [editingStudent, setEditingStudent] = useState(null)

  const { isUrdu } = useLanguage()

  // Scroll to top whenever website page changes
  useEffect(() => {
    if (view === 'website') {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant',
      })
    }
  }, [websitePage, view])

  const handleNavigate = (page) => {
    setWebsitePage(page)
  }

  const handleEditStudent = (student) => {
    setEditingStudent(student)
    setActivePage('admissions')
  }

  const handleSaveComplete = () => {
    setEditingStudent(null)
    setActivePage('students')
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
    setActivePage('students')
  }

  const handleAdminLogin = () => {
    setView('admin')
    setActivePage('dashboard')
  }

  const renderWebsitePage = () => {
    switch (websitePage) {
      case 'about':
        return <About />

      case 'academics':
        return <Academics />

      case 'admissions':
        return <AdmissionsWebsite />

      case 'gallery':
        return <Gallery />

      case 'contact':
        return <Contact />

      case 'home':
      default:
        return <Home onNavigate={handleNavigate} />
    }
  }

  const renderAdminPage = () => {
    switch (activePage) {
      case 'admissions':
        return (
          <Admissions
            editingStudent={editingStudent}
            onSaveComplete={handleSaveComplete}
            onCancelEdit={handleCancelEdit}
          />
        )

      case 'students':
        return <Students onEdit={handleEditStudent} />

      case 'attendance':
        return <Attendance />

      case 'fees':
        return <Fees />

      case 'teachers':
        return <Teachers />

      case 'classes':
        return <Classes />

      case 'timetable':
        return <Timetable />

      case 'examinations':
        return <Examinations />

      case 'marks':
        return <MarksManagement />

      case 'results':
        return <ResultManagement />

      case 'reports':
        return <Reports />

      case 'dashboard':
      default:
        return <Dashboard />
    }
  }

  if (view === 'website') {
    return (
      <div className="website-container">
        <WebsiteNavbar
          activePage={websitePage}
          onNavigate={handleNavigate}
          onAdminLogin={handleAdminLogin}
        />

        <main>
          {renderWebsitePage()}
        </main>

        <WebsiteFooter
          onNavigate={handleNavigate}
          onAdminLogin={handleAdminLogin}
        />
      </div>
    )
  }

  return (
    <div
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="app-container"
    >
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeItem={activePage}
        onNavigate={(page) => {
          if (page !== 'admissions') {
            setEditingStudent(null)
          }

          setActivePage(page)
        }}
      />

      <div
        className={`app-content ${
          isUrdu ? 'md:mr-[270px]' : 'md:ml-[270px]'
        }`}
      >
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <div className="px-5 pt-3">
          <button
            onClick={() => setView('website')}
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to School Website
          </button>
        </div>

        <main className="app-main">
          {renderAdminPage()}
        </main>
      </div>
    </div>
  )
}

export default App
