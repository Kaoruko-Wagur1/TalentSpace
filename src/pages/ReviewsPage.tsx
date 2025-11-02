import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import Reviews from '../components/Reviews'

const ReviewsPage = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors mb-4">
            <ArrowLeft className="w-5 h-5" />
            {t('common.back')}
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('home.reviews')}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Что говорят наши пользователи о TalentSpace
          </p>
        </div>

        <Reviews />
      </div>
    </div>
  )
}

export default ReviewsPage
