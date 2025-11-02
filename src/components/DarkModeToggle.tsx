import { Moon, Sun } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { toggleTheme } from '../store/slices/uiSlice'
import { RootState } from '../store/store'

const DarkModeToggle = () => {
  const dispatch = useDispatch()
  const { theme } = useSelector((state: RootState) => state.ui)

  const handleToggleTheme = () => {
    dispatch(toggleTheme())
  }

  return (
    <button
      onClick={handleToggleTheme}
      className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-300 dark:border-gray-600"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  )
}

export default DarkModeToggle