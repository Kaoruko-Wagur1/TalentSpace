import { Link, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Briefcase, Menu, X, Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCallback, useState } from 'react'
import { RootState } from '../store/store'
import { setLanguage, toggleTheme } from '../store/slices/uiSlice'

const Header = () => {
  const location = useLocation()
  const dispatch = useDispatch()
  const { t, i18n } = useTranslation()
  const { language, theme } = useSelector((state: RootState) => state.ui)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path: string) => location.pathname === path

  const changeLanguage = useCallback(() => {
    const newLang = language === 'ru' ? 'en' : 'ru'
    dispatch(setLanguage(newLang))
    i18n.changeLanguage(newLang)
  }, [i18n, language, dispatch])

  const handleToggleTheme = useCallback(() => {
    dispatch(toggleTheme())
  }, [dispatch])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-40 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-orange-500 dark:text-orange-400">
            <Briefcase size={24} className="sm:size-7" />
            <span className="text-lg sm:text-xl font-bold">TalentSpace</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              to="/"
              className={`${
                isActive('/') ? 'text-orange-500 dark:text-orange-400 border-b-2 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
              } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium text-sm lg:text-base`}
            >
              {t('navigation.home')}
            </Link>
            <Link
              to="/jobs"
              className={`${
                isActive('/jobs') ? 'text-orange-500 dark:text-orange-400 border-b-2 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
              } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium text-sm lg:text-base`}
            >
              {t('navigation.jobs')}
            </Link>
            <Link
              to="/find-employees"
              className={`${
                isActive('/find-employees') ? 'text-orange-500 dark:text-orange-400 border-b-2 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
              } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium text-sm lg:text-base`}
            >
              {t('navigation.findEmployees')}
            </Link>
            <Link
              to="/my-jobs"
              className={`${
                isActive('/my-jobs') ? 'text-orange-500 dark:text-orange-400 border-b-2 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
              } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium text-sm lg:text-base`}
            >
              {t('navigation.myJobs')}
            </Link>
            <Link
              to="/my-resumes"
              className={`${
                isActive('/my-resumes') ? 'text-orange-500 dark:text-orange-400 border-b-2 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
              } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium text-sm lg:text-base`}
            >
              {t('navigation.myResumes')}
            </Link>
            
            
            <button
              onClick={handleToggleTheme}
              className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-300 dark:border-gray-600"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={changeLanguage}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-medium text-sm border border-gray-300 dark:border-gray-600"
            >
              {language === 'ru' ? 'EN' : 'RU'}
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={handleToggleTheme}
              className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-300 dark:border-gray-600"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={changeLanguage}
              className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-xs border border-gray-300 dark:border-gray-600"
            >
              {language === 'ru' ? 'EN' : 'RU'}
            </button>
            <button
              onClick={toggleMenu}
              className="text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-gray-900 shadow-lg z-50 border-t border-gray-200 dark:border-gray-800">
            <nav className="flex flex-col py-4">
              <Link
                to="/"
                className={`${
                  isActive('/') ? 'text-orange-500 dark:text-orange-400 border-r-4 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
                } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium px-4 py-3`}
                onClick={closeMenu}
              >
                {t('navigation.home')}
              </Link>
              <Link
                to="/jobs"
                className={`${
                  isActive('/jobs') ? 'text-orange-500 dark:text-orange-400 border-r-4 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
                } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium px-4 py-3`}
                onClick={closeMenu}
              >
                {t('navigation.jobs')}
              </Link>
              <Link
                to="/find-employees"
                className={`${
                  isActive('/find-employees') ? 'text-orange-500 dark:text-orange-400 border-r-4 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
                } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium px-4 py-3`}
                onClick={closeMenu}
              >
                {t('navigation.findEmployees')}
              </Link>
              <Link
                to="/my-jobs"
                className={`${
                  isActive('/my-jobs') ? 'text-orange-500 dark:text-orange-400 border-r-4 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
                } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium px-4 py-3`}
                onClick={closeMenu}
              >
                {t('navigation.myJobs')}
              </Link>
              <Link
                to="/my-resumes"
                className={`${
                  isActive('/my-resumes') ? 'text-orange-500 dark:text-orange-400 border-r-4 border-orange-500 dark:border-orange-400' : 'text-gray-700 dark:text-gray-300'
                } hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium px-4 py-3`}
                onClick={closeMenu}
              >
                {t('navigation.myResumes')}
              </Link>
              
              {/* Mobile Dark Mode Toggle */}
              <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={handleToggleTheme}
                  className="w-full flex items-center justify-center gap-2 p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-300 dark:border-gray-600"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-5 h-5" />
                      <span>{t('theme.light')}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-5 h-5" />
                      <span>{t('theme.dark')}</span>
                    </>
                  )}
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header