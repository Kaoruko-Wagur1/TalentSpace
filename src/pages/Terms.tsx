import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, FileText, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

const Terms = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors mb-4">
            <ArrowLeft className="w-5 h-5" />
            {t('common.back')}
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">{t('footer.terms')}</h1>

          <div className="space-y-6 text-gray-700 dark:text-gray-300">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <FileText className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Общие положения</h2>
              </div>
              <p className="leading-relaxed">
                Используя сервис TalentSpace, вы соглашаетесь с настоящими условиями использования. Пожалуйста, внимательно прочитайте эти условия перед использованием платформы.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Разрешенное использование</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>Поиск работы и публикация резюме</li>
                <li>Размещение вакансий для работодателей</li>
                <li>Просмотр профилей кандидатов</li>
                <li>Связь между работодателями и соискателями</li>
                <li>Использование фильтров и поиска</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <XCircle className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Запрещенные действия</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>Публикация ложной или вводящей в заблуждение информации</li>
                <li>Спам и массовая рассылка нежелательных сообщений</li>
                <li>Использование платформы для мошенничества</li>
                <li>Копирование и распространение контента без разрешения</li>
                <li>Попытки взлома или нарушения безопасности системы</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Ответственность пользователей</h2>
              </div>
              <p className="leading-relaxed">
                Пользователи несут полную ответственность за:
              </p>
              <ul className="list-disc list-inside space-y-2 mt-2 leading-relaxed">
                <li>Точность предоставленной информации</li>
                <li>Соблюдение законов в вашей юрисдикции</li>
                <li>Защиту своих учетных данных</li>
                <li>Поведение при общении с другими пользователями</li>
              </ul>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-xl mt-8">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Изменения в условиях</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Мы оставляем за собой право изменять эти условия в любое время. Продолжая использовать сервис после изменений, вы соглашаетесь с обновленными условиями.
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

export default Terms
