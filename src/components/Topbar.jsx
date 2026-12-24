
import {
  FiMenu,
  FiBell,
  FiSearch,
  FiGlobe,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'

function Topbar({ onMenuClick }) {
  const { language, changeLanguage, t, isUrdu } = useLanguage()

  const toggleLanguage = () => {
    changeLanguage(language === 'en' ? 'ur' : 'en')
  }

  return (
    <header
      className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-8"
    >
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
        >
          <FiMenu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {isUrdu ? 'اسکول ڈیش بورڈ' : 'School Dashboard'}
          </h2>

          <p className="hidden text-xs text-gray-500 sm:block">
            {t('welcomeAdmin')}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 md:gap-5">

        {/* Language Switch */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
          title="Change Language"
        >
          <FiGlobe size={17} />
          <span>{language === 'en' ? 'اردو' : 'English'}</span>
        </button>

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 sm:flex">
          <FiSearch className="text-gray-500" />

          <input
            type="text"
            placeholder={t('search')}
            className="w-32 bg-transparent text-sm outline-none md:w-44"
          />
        </div>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100">
          <FiBell size={21} />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              {isUrdu ? 'ایڈمن' : 'Admin'}
            </p>

            <p className="text-xs text-gray-500">
              {t('administrator')}
            </p>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Topbar
