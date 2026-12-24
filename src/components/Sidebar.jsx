
import {
  FiGrid,
  FiUserPlus,
  FiUsers,
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiBookOpen,
  FiClipboard,
  FiBarChart2,
  FiSettings,
  FiLogOut,
  FiX,
  FiChevronRight,
  FiShield,
  FiEdit3,
  FiAward,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'

const menuItems = [
  { name: 'dashboard', icon: FiGrid },
  { name: 'admissions', icon: FiUserPlus },
  { name: 'students', icon: FiUsers },
  { name: 'attendance', icon: FiCalendar },
  { name: 'fees', label: 'Fee Management', icon: FiDollarSign },
  { name: 'teachers', icon: FiUsers },
  { name: 'classes', icon: FiBookOpen },
  { name: 'timetable', label: 'Timetable', icon: FiClock },
  { name: 'examinations', icon: FiClipboard },
  { name: 'marks', label: 'Marks Management', icon: FiEdit3 },
  { name: 'results', label: 'Result Management', icon: FiAward },
  { name: 'reports', icon: FiBarChart2 },
]

function Sidebar({ open, onClose, activeItem, onNavigate }) {
  const { t, isUrdu } = useLanguage()

  const settingsItems = [
    { name: 'settings', icon: FiSettings },
  ]

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 overflow-x-clip bg-slate-950/60 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        dir={isUrdu ? 'rtl' : 'ltr'}
        className={`fixed ${
          isUrdu ? 'right-0' : 'left-0'
        } top-0 z-50 flex h-screen w-[min(270px,85vw)] max-w-[85vw] flex-col overflow-x-hidden border-slate-700/60 bg-[#111827] text-white shadow-2xl transition-transform duration-300 ${
          isUrdu ? 'border-l' : 'border-r'
        } ${
          open
            ? 'translate-x-0'
            : isUrdu
              ? 'translate-x-full'
              : '-translate-x-full'
        } md:translate-x-0`}
      >
        <div className="flex h-[88px] shrink-0 items-center justify-between border-b border-white/[0.08] px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20">
              <FiBookOpen size={23} />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-wide text-amber-400">
                بابُ العِلم
              </h1>
              <p className="mt-1 text-[9px] font-semibold tracking-[2px] text-slate-400">
                SCHOOL MANAGEMENT
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white md:hidden"
          >
            <FiX size={21} />
          </button>
        </div>

        <div className="mx-4 mt-5 shrink-0 rounded-xl border border-white/[0.08] bg-white/[0.04] p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
              <FiShield size={20} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                School Administration
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Admin Panel
              </p>
            </div>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
            {t('mainMenu')}
          </p>

          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = activeItem === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    onNavigate(item.name)
                    onClose()
                  }}
                  className={`group flex w-full min-w-0 items-center justify-between gap-2 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                    active
                      ? 'bg-amber-400 font-semibold text-slate-950 shadow-lg shadow-amber-500/10'
                      : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      size={19}
                      className={`shrink-0 ${
                        active
                          ? 'text-slate-950'
                          : 'text-slate-400 group-hover:text-amber-400'
                      }`}
                    />
                    <span className="truncate">
                      {item.label || t(item.name)}
                    </span>
                  </span>

                  {active && (
                    <FiChevronRight
                      size={17}
                      className={`shrink-0 ${isUrdu ? 'rotate-180' : ''}`}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="my-6 border-t border-white/[0.08]" />

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
            System
          </p>

          {settingsItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                onClick={() => {
                  onNavigate(item.name)
                  onClose()
                }}
                className={`flex w-full min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  activeItem === item.name
                    ? 'bg-amber-400 font-semibold text-slate-950'
                    : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <Icon size={19} className="shrink-0" />
                <span className="truncate">{t(item.name)}</span>
              </button>
            )
          })}
        </div>

        <div className="shrink-0 border-t border-white/[0.08] p-4">
          <div className="mb-3 flex min-w-0 items-center gap-3 rounded-xl bg-white/[0.05] p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-600 font-bold text-slate-950">
              A
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                Administrator
              </p>
              <p className="text-xs text-slate-400">
                Super Admin
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onNavigate('dashboard')
              onClose()
            }}
            className="flex w-full min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
          >
            <FiLogOut size={19} className="shrink-0" />
            {t('logout')}
          </button>

          <p className="mt-4 text-center text-[10px] tracking-wider text-slate-500">
            Developed by Toseef Ajmal
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
