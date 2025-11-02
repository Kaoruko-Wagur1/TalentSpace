import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Building2, MapPin, DollarSign, Clock, Briefcase, User, Phone } from 'lucide-react'
import { RootState } from '../store/store'
import { openModal } from '../store/slices/uiSlice'
import { getCountryByCity, formatPhoneNumberByCountry, getCurrencyByCity } from '../types'

const JobDetail = () => {
  // Get job ID from URL parameters
  const { id } = useParams()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { jobs } = useSelector((state: RootState) => state.jobs)
  const navigate = useNavigate()

  // Find the job by ID
  const job = jobs.find(j => j.id === id)

  // Redirect to jobs page if job not found
  useEffect(() => {
    if (!job) {
      navigate('/jobs')
    }
  }, [job, navigate])

  // Show not found message if job doesn't exist
  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Вакансия не найдена</h2>
          <Link to="/jobs" className="text-purple-600 hover:text-purple-800">
            Вернуться к списку вакансий
          </Link>
        </div>
      </div>
    )
  }

  // Handle job application button click
  const handleApply = () => {
    if (job) {
      dispatch(openModal({ type: 'application', jobId: job.id }))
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
        {/* Back to jobs link */}
        <div className="mb-8 flex justify-between items-center">
          <Link
            to="/jobs"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            ← {t('jobDetail.backToJobs')}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main job content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job header */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Building2 className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                  <p className="text-xl text-gray-600 mb-4">{job.company}</p>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-5 h-5" />
                      <span>{job.city}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign className="w-5 h-5" />
                      <span className="font-semibold text-green-600">{formatSalary(job.salary, job.city)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-5 h-5" />
                      <span>{job.type || 'Full Time'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Briefcase className="w-5 h-5" />
                      <span>{job.level || 'Middle'}</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Apply button */}
              <button
                onClick={handleApply}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
              >
                {t('jobDetail.apply')}
              </button>
            </div>

            {/* Job description */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t('jobDetail.description')}
              </h2>
              <div className="border-t border-gray-200 pt-6">
                <p className="text-gray-700 leading-relaxed">{job.description}</p>
              </div>
            </div>

            {/* Job requirements */}
            {job.requirements && job.requirements.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {t('jobDetail.requirements')}
                </h2>
                <div className="border-t border-gray-200 pt-6">
                  <ul className="space-y-2">
                    {job.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Job responsibilities */}
            {job.responsibilities && job.responsibilities.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {t('jobDetail.responsibilities')}
                </h2>
                <div className="border-t border-gray-200 pt-6">
                  <ul className="space-y-2">
                    {job.responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span className="text-gray-700">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Job conditions */}
            {job.conditions && job.conditions.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {t('jobDetail.conditions')}
                </h2>
                <div className="border-t border-gray-200 pt-6">
                  <ul className="space-y-2">
                    {job.conditions.map((cond, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span className="text-gray-700">{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Job info card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {t('jobDetail.jobInfo')}
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {t('jobDetail.specialization')}:
                  </span>
                  <span className="font-medium text-gray-900">{job.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {t('jobDetail.experience')}:
                  </span>
                  <span className="font-medium text-gray-900">{job.level || 'Middle'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {t('jobDetail.employmentType')}:
                  </span>
                  <span className="font-medium text-gray-900">{job.type || 'Full Time'}</span>
                </div>
              </div>
              {/* Apply button */}
              <button
                onClick={handleApply}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
              >
                {t('jobDetail.apply')}
              </button>
            </div>

            {/* Employer info card */}
            {(job.employerName || job.employerPhone) && (
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('jobDetail.employer')}
                </h3>
                <div className="space-y-3">
                  {job.employerName && (
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-purple-600" />
                      <span className="text-gray-700">{job.employerName}</span>
                    </div>
                  )}
                  {job.employerPhone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600" />
                      <span className="text-gray-700">{formatPhoneNumberByCountry(job.employerPhone, getCountryByCity(job.city))}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobDetail