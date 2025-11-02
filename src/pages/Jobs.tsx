import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { MapPin, DollarSign, Clock, Building2, Search, Filter, X } from 'lucide-react'
import { RootState } from '../store/store'
import { setFilters, applyFilters, resetFilters } from '../store/slices/jobsSlice'
import { CITIES, getCurrencyByCity } from '../types'
import Pagination from '../components/Pagination'
import TranslatedText from '../components/TranslatedText'

const Jobs = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { filteredJobs, filters } = useSelector((state: RootState) => state.jobs)
  const [showFilters, setShowFilters] = useState(false)
  const [searchParams] = useSearchParams()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 15

  // Загружаем параметры из URL при загрузке страницы
  useEffect(() => {
    const search = searchParams.get('search') || ''
    const city = searchParams.get('city') || ''
    const category = searchParams.get('category') || ''
    
    dispatch(setFilters({ search, city, category }))
  }, [dispatch, searchParams])

  useEffect(() => {
    dispatch(applyFilters())
    setCurrentPage(1) // Сбрасываем страницу при изменении фильтров
  }, [dispatch, filters])

  // Вычисляем данные для пагинации
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentJobs = filteredJobs.slice(startIndex, endIndex)

  const handleFilterChange = (key: string, value: string | number | null) => {
    dispatch(setFilters({ [key]: value }))
  }

  const handleApplyFilters = () => {
    dispatch(applyFilters())
  }

  const handleResetFilters = () => {
    dispatch(resetFilters())
  }

  const formatSalary = (salary: string, city: string) => {
    const [from, to] = salary.split('-')
    const currency = getCurrencyByCity(city)
    
    // Adjust salary based on currency
    let multiplier = 1
    if (currency === '$') {
      // For dollars, reduce by 10-13 times
      multiplier = 1 / 12
    } else if (currency === '€') {
      // For euros, reduce by 10-13 times
      multiplier = 1 / 12
    } else if (currency === 'тенге') {
      // For tenge, increase by 2 times
      multiplier = 2
    }
    
    const adjustedFrom = Math.round(parseInt(from) * multiplier)
    if (to) {
      const adjustedTo = Math.round(parseInt(to) * multiplier)
      return `${adjustedFrom.toLocaleString()} - ${adjustedTo.toLocaleString()} ${currency}`
    }
    return `${adjustedFrom.toLocaleString()}+ ${currency}`
  }

  const categories = ['IT', 'Design', 'Marketing', 'Sales', 'Finance', 'Management', 'Analytics']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('jobs.title')}</h1>
        </div>
          
          {/* Mobile Search */}
          <div className="lg:hidden mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('jobs.search')}
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Filter className="w-4 h-4" />
              {t('jobs.filters')}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg transition-colors duration-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('jobs.filters')}</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Search */}
                  <div className="lg:hidden">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('jobs.search')}
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder={t('jobs.search')}
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('jobs.category')}
                    </label>
                    <select
                      value={filters.category}
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">{t('jobs.allCategories')}</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  {/* Salary Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('jobs.salaryFrom')}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.salaryFrom || ''}
                        onChange={(e) => handleFilterChange('salaryFrom', e.target.value ? parseInt(e.target.value) : null)}
                        className="px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.salaryTo || ''}
                        onChange={(e) => handleFilterChange('salaryTo', e.target.value ? parseInt(e.target.value) : null)}
                        className="px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('jobs.city')}
                    </label>
                    <select
                      value={filters.city}
                      onChange={(e) => handleFilterChange('city', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">{t('jobs.allCities')}</option>
                      {CITIES.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={handleApplyFilters}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
                    >
                      {t('jobs.applyFilters')}
                    </button>
                    <button
                      onClick={handleResetFilters}
                      className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                      {t('jobs.resetFilters')}
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Jobs List */}
            <div className="flex-1">

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {currentJobs.map((job) => (
                  <Link key={job.id} to={`/jobs/${job.id}`}>
                    <div className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-600 group h-full flex flex-col">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white">
                          <Building2 className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-2">
                            <TranslatedText>{job.title}</TranslatedText>
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 truncate">
                            <TranslatedText>{job.company || 'Company'}</TranslatedText>
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4 flex-1">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">
                            <TranslatedText>{job.city}</TranslatedText>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <DollarSign className="w-4 h-4" />
                          <span className="text-sm font-semibold text-green-600">
                            {formatSalary(job.salary, job.city)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">
                            <TranslatedText>{job.type || 'Full Time'}</TranslatedText>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                          <TranslatedText>{job.category}</TranslatedText>
                        </span>
                        <span className="text-sm text-gray-500">
                          <TranslatedText>{job.postedAt || '2 дня назад'}</TranslatedText>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {filteredJobs.length === 0 && (
                <div className="text-center py-12">
                  <Building2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Вакансии не найдены</h3>
                  <p className="text-gray-600 dark:text-gray-400">Попробуйте изменить параметры поиска</p>
                </div>
              )}

              {/* Пагинация */}
              {filteredJobs.length > 0 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  itemsPerPage={itemsPerPage}
                  totalItems={filteredJobs.length}
                />
              )}
            </div>
          </div>
        </div>
      </div>
  )
}

export default Jobs
