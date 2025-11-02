import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Search, User, Briefcase } from 'lucide-react'
import { RootState } from '../store/store'
import { setFilters, applyFilters, resetFilters } from '../store/slices/resumesSlice'
import { CITIES, PROFESSIONS } from '../types'
import Pagination from '../components/Pagination'

const FindEmployees = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { filteredResumes, filters } = useSelector((state: RootState) => state.resumes)
  const [currentPage, setCurrentPage] = useState(1)
  // Вычисляем данные для пагинации
  const itemsPerPage = 15

  // Apply filters when they change
  useEffect(() => {
    dispatch(applyFilters())
    setCurrentPage(1)
  }, [dispatch, filters])

  // Calculate pagination values
  const totalPages = Math.ceil(filteredResumes.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentResumes = filteredResumes.slice(startIndex, endIndex)

  // Handle filter input changes
  const handleFilterChange = (key: string, value: string) => {
    dispatch(setFilters({ [key]: value }))
  }

  // Apply filters button handler
  const handleApplyFilters = () => {
    dispatch(applyFilters())
  }

  // Reset all filters button handler
  const handleResetFilters = () => {
    dispatch(resetFilters())
  }

  // Handle page change for pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {t('findEmployees.title')}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Найдите идеального сотрудника для вашей компании
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-80">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg transition-colors duration-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('findEmployees.filters')}</h3>
              </div>

              <div className="space-y-4">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Поиск
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Поиск кандидатов..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Profession */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('findEmployees.profession')}
                  </label>
                  <select
                    value={filters.profession}
                    onChange={(e) => handleFilterChange('profession', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">{t('findEmployees.allProfessions')}</option>
                    {PROFESSIONS.map(profession => (
                      <option key={profession} value={profession}>{profession}</option>
                    ))}
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('findEmployees.city')}
                  </label>
                  <select
                    value={filters.city}
                    onChange={(e) => handleFilterChange('city', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">{t('findEmployees.allCities')}</option>
                    {CITIES.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('findEmployees.experience')}
                  </label>
                  <select
                    value={filters.experience}
                    onChange={(e) => handleFilterChange('experience', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">{t('findEmployees.allExperience')}</option>
                    {['Junior', 'Middle', 'Senior'].map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button
                    onClick={handleApplyFilters}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
                  >
                    {t('findEmployees.applyFilters')}
                  </button>
                  <button
                    onClick={handleResetFilters}
                    className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    {t('findEmployees.resetFilters')}
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Candidates List */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {currentResumes.map((resume) => (
                <Link key={resume.id} to={`/candidates/${resume.id}`}>
                  <div className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-600 group h-full flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white">
                        <User className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {resume.name} {resume.surname}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">{resume.profession}</p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4 flex-1">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{resume.city}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-sm">{resume.experience || 'Опыт не указан'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">{resume.phone}</span>
                      </div>
                    </div>

                    {/* Skills section */}
                    {resume.skills && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-500 mb-2">Навыки:</p>
                        <div className="flex flex-wrap gap-1">
                          {resume.skills.split(',').slice(0, 3).map((skill, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 rounded-full text-xs"
                            >
                              {skill.trim()}
                            </span>
                          ))}
                          {resume.skills.split(',').length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 rounded-full text-xs">
                              +{resume.skills.split(',').length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Age and contact button */}
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {resume.age ? `${resume.age} лет` : 'Возраст не указан'}
                      </span>
                      <span className="text-sm text-purple-600 font-medium dark:text-purple-400">
                        {t('findEmployees.contact')}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* No candidates found message */}
            {filteredResumes.length === 0 && (
              <div className="text-center py-12">
                <User className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Кандидаты не найдены</h3>
                <p className="text-gray-600 dark:text-gray-400">Попробуйте изменить параметры поиска</p>
              </div>
            )}

            {/* Пагинация */}
            {totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  itemsPerPage={itemsPerPage}
                  totalItems={filteredResumes.length}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FindEmployees