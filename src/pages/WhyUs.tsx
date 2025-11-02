import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Zap, DollarSign, Users, TrendingUp, Shield, Heart, Award, Globe } from 'lucide-react'

const WhyUs = () => {
  const { t } = useTranslation()

  const benefits = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Быстрый поиск',
      description: 'Найдите работу или сотрудника за минуты благодаря умному поиску и фильтрам.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Большая база',
      description: 'Тысячи вакансий и резюме от профессионалов со всего мира на одной платформе.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Безопасность',
      description: 'Ваши данные защищены современным шифрованием и конфиденциальны.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Качество',
      description: 'Проверенные работодатели и квалифицированные кандидаты.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Международная платформа',
      description: 'Доступ к вакансиям и кандидатам из более чем 20 городов мира.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Поддержка 24/7',
      description: 'Наша команда всегда готова помочь вам с любыми вопросами.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Удобство использования',
      description: 'Интуитивно понятный интерфейс и приятный дизайн.'
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Прозрачность',
      description: 'Честная информация о зарплатах в разных валютах и городах.'
    }
  ]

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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('home.benefits.title')}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Узнайте, почему тысячи пользователей выбирают TalentSpace для поиска работы и сотрудников
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{benefit.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Присоединяйтесь к TalentSpace сегодня!</h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Начните свой путь к успешной карьере или найдите идеального сотрудника для вашей команды.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/jobs" className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Найти работу
            </Link>
            <Link to="/find-employees" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              Найти сотрудника
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhyUs
