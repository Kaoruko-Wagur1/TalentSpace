import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { MapPin, DollarSign, Clock, Building2, Edit, Trash2, Plus } from 'lucide-react'
import { RootState } from '../store/store'
import { deleteJob } from '../store/slices/jobsSlice'
import { getCurrencyByCity } from '../types'

const MyJobs = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { jobs } = useSelector((state: RootState) => state.jobs)
  
  // Filter jobs to show only user-created jobs
  const userJobs = jobs.filter(job => job.id.startsWith('user_'))

  // Handle job deletion with confirmation
  const handleDeleteJob = (jobId: string) => {
    if (window.confirm('Вы уверены, что хотите удалить эту работу?')) {
      dispatch(deleteJob(jobId))
    }
  }

  // Format salary based on city currency
  const formatSalary = (salary: string, city: string) => {
    const [from, to] = salary.split('-')
    const currency = getCurrencyByCity(city)
    
    // Apply currency multipliers
    let multiplier = 1
    if (currency === '$') {
      multiplier = 1 / 12
    } else if (currency === '€') {
      multiplier = 1 / 12
    } else if (currency === 'тенге') {
      multiplier = 2
    }
    
    const adjustedFrom = Math.round(parseInt(from) * multiplier)
    if (to) {
      const adjustedTo = Math.round(parseInt(to) * multiplier)
      return `${adjustedFrom.toLocaleString()} - ${adjustedTo.toLocaleString()} ${currency}`
    }
    return `${adjustedFrom.toLocaleString()}+ ${currency}`
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          {/* Page header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t('myJobs.title')}
            </h1>
            <p className="text-gray-600">
              {t('myJobs.subtitle')}
            </p>
          </div>
        </div>

        {/* Show message if no jobs, otherwise show job list */}
        {userJobs.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {t('myJobs.noJobs')}
            </h3>
            <p className="text-gray-600 mb-6">
              {t('myJobs.noJobsDescription')}
            </p>
            {/* Add job button */}
            <Link
              to="/post-job"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              {t('myJobs.addJob')}
            </Link>
          </div>
        ) : (
          /* Job cards grid */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {userJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
                      {job.title}
                    </h3>
                    <p className="text-gray-600 truncate">
                      {job.company || 'Компания не указана'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">
                      {job.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm font-semibold text-green-600">
                      {formatSalary(job.salary, job.city)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">
                      {job.type || 'Full Time'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    {job.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    {job.postedAt || 'Недавно'}
                  </span>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <Link
                    to={`/jobs/${job.id}`}
                    className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors text-center text-sm"
                  >
                    {t('myJobs.viewJob')}
                  </Link>
                  <Link
                    to={`/edit-job/${job.id}`}
                    className="flex-1 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-blue-200 transition-colors text-center text-sm flex items-center justify-center gap-1"
                  >
                    <Edit className="w-4 h-4" />
                    {t('myJobs.editJob')}
                  </Link>
                  <button
                    onClick={() => handleDeleteJob(job.id)}
                    className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold hover:bg-red-200 transition-colors flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyJobs