import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, User, Briefcase, Calendar, ArrowLeft } from 'lucide-react'
import { RootState } from '../store/store'
import { openModal } from '../store/slices/uiSlice'

const CandidateDetail = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { resumes } = useSelector((state: RootState) => state.resumes)

  // Find the candidate by ID
  const candidate = resumes.find(resume => resume.id === id)

  if (!candidate) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Кандидат не найден</h2>
          <p className="text-gray-600 mb-4">Запрашиваемый кандидат не существует</p>
          <Link
            to="/find-employees"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Вернуться к списку кандидатов
          </Link>
        </div>
      </div>
    )
  }

  const handleContact = () => {
    dispatch(openModal({ type: 'contact', resumeId: candidate.id }))
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <Link
            to="/find-employees"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            {t('candidateDetail.backToCandidates')}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Candidate Hero */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white">
                  <User className="w-10 h-10" />
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {candidate.name} {candidate.surname}
                  </h1>
                  <p className="text-xl text-gray-600 mb-4">{candidate.profession}</p>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-5 h-5" />
                      <span>{candidate.city}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-5 h-5" />
                      <span>{candidate.age ? `${candidate.age} лет` : 'Возраст не указан'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Briefcase className="w-5 h-5" />
                      <span>{candidate.experience || 'Опыт не указан'}</span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={handleContact}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
              >
                {t('candidateDetail.contact')}
              </button>
            </div>

            {/* About Section */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('candidateDetail.about')}</h2>
              <div className="border-t border-gray-200 pt-6">
                <p className="text-gray-700 leading-relaxed">
                  {candidate.about || 'Информация о кандидате не предоставлена.'}
                </p>
              </div>
            </div>

            {/* Skills Section */}
            {candidate.skills && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('candidateDetail.skills')}</h2>
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.split(',').map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Experience Section */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('candidateDetail.experience')}</h2>
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center gap-3">
                  <Briefcase className="w-6 h-6 text-purple-600" />
                  <div>
                    <p className="font-semibold text-gray-900">{candidate.profession}</p>
                    <p className="text-gray-600">{candidate.experience || 'Опыт не указан'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('candidateDetail.contactInfo')}</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">{candidate.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">{candidate.city}</span>
                </div>
              </div>
              <button
                onClick={handleContact}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
              >
                {t('candidateDetail.contact')}
              </button>
            </div>

            {/* Quick Info */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Быстрая информация</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Профессия:</span>
                  <span className="font-medium text-gray-900">{candidate.profession}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Город:</span>
                  <span className="font-medium text-gray-900">{candidate.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Возраст:</span>
                  <span className="font-medium text-gray-900">
                    {candidate.age ? `${candidate.age} лет` : 'Не указан'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Опыт:</span>
                  <span className="font-medium text-gray-900">{candidate.experience || 'Не указан'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CandidateDetail

