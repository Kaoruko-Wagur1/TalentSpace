import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Shield, Lock, Eye, Database } from 'lucide-react'

const Privacy = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            {t('common.back')}
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            {t('footer.privacy')}
          </h1>

          <div className="space-y-6 text-gray-700 dark:text-gray-300">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Защита ваших данных
                </h2>
              </div>
              <p className="leading-relaxed">
                TalentSpace серьезно относится к защите вашей конфиденциальности. Мы используем современные технологии шифрования для защиты ваших персональных данных.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <Database className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Какие данные мы собираем
                </h2>
              </div>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>Имя и контактная информация</li>
                <li>Информация о профессиональном опыте</li>
                <li>Данные о вакансиях и резюме</li>
                <li>История поиска и просмотров</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <Lock className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Как мы используем ваши данные
                </h2>
              </div>
              <p className="leading-relaxed">
                Ваши данные используются исключительно для:
              </p>
              <ul className="list-disc list-inside space-y-2 mt-2 leading-relaxed">
                <li>Предоставления услуг по поиску работы и сотрудников</li>
                <li>Улучшения качества наших сервисов</li>
                <li>Связи между работодателями и соискателями</li>
                <li>Отправки уведомлений о новых вакансиях</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <Eye className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Ваши права
                </h2>
              </div>
              <p className="leading-relaxed">
                Вы имеете право:
              </p>
              <ul className="list-disc list-inside space-y-2 mt-2 leading-relaxed">
                <li>Запрашивать доступ к вашим персональным данным</li>
                <li>Исправлять неточную информацию</li>
                <li>Удалять свои данные из системы</li>
                <li>Отказаться от рассылок и уведомлений</li>
              </ul>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-xl mt-8">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Вопросы по конфиденциальности?
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Если у вас есть вопросы о нашей политике конфиденциальности, свяжитесь с нами через{' '}
                <Link to="/contact" className="text-purple-600 dark:text-purple-400 hover:underline">
                  страницу контактов
                </Link>.
              </p>
            </div>

            <div className="text-sm text-gray-500 dark:text-gray-400 mt-8">
              <p>Последнее обновление: {new Date().toLocaleDateString('ru-RU')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Privacy
