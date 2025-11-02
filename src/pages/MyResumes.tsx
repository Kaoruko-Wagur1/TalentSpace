import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { MapPin, Phone, User, Edit, Trash2, Plus } from 'lucide-react'
import { RootState } from '../store/store'
import { deleteResume } from '../store/slices/resumesSlice'
import TranslatedText from '../components/TranslatedText'

const MyResumes = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { resumes } = useSelector((state: RootState) => state.resumes)
  
  // Берем только одно пользовательское резюме (последнее созданное)
  const userResume = resumes.find(resume => resume.id.startsWith('user_'))

  const handleDeleteResume = (resumeId: string) => {
    if (window.confirm('Вы уверены, что хотите удалить это резюме?')) {
      dispatch(deleteResume(resumeId))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              <TranslatedText>{t('myResumes.title')}</TranslatedText>
            </h1>
            <p className="text-gray-600">
              <TranslatedText>{t('myResumes.subtitle')}</TranslatedText>
            </p>
          </div>
        </div>

        {/* Список резюме */}
        {!userResume ? (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              <TranslatedText>{t('myResumes.noResume')}</TranslatedText>
            </h3>
            <p className="text-gray-600 mb-6">
              <TranslatedText>{t('myResumes.noResumeDescription')}</TranslatedText>
            </p>
            <Link
              to="/create-resume"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <TranslatedText>{t('myResumes.addResume')}</TranslatedText>
            </Link>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white">
                  <User className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    <TranslatedText>{userResume.name}</TranslatedText>
                  </h3>
                  <p className="text-gray-600 truncate">
                    <TranslatedText>{userResume.profession}</TranslatedText>
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">
                    <TranslatedText>{userResume.city}</TranslatedText>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{userResume.phone}</span>
                </div>
                {userResume.experience && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="w-4 h-4" />
                    <span className="text-sm">
                      <TranslatedText>{userResume.experience}</TranslatedText>
                    </span>
                  </div>
                )}
              </div>

              {userResume.skills && (
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">Навыки:</p>
                  <div className="flex flex-wrap gap-1">
                    {userResume.skills.split(',').slice(0, 3).map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                    {userResume.skills.split(',').length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                        +{userResume.skills.split(',').length - 3}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Link
                  to={`/candidates/${userResume.id}`}
                  className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors text-center text-sm"
                >
                  <TranslatedText>{t('myResumes.viewResume')}</TranslatedText>
                </Link>
                <Link
                  to={`/edit-resume/${userResume.id}`}
                  className="flex-1 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-blue-200 transition-colors text-center text-sm flex items-center justify-center gap-1"
                >
                  <Edit className="w-4 h-4" />
                  <TranslatedText>{t('myResumes.editResume')}</TranslatedText>
                </Link>
                <button
                  onClick={() => handleDeleteResume(userResume.id)}
                  className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold hover:bg-red-200 transition-colors flex items-center justify-center gap-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyResumes