import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Lightbulb, Target, TrendingUp, Users, Award, BookOpen } from 'lucide-react'

const CareerTips = () => {
  const { t } = useTranslation()

  const tips = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Определите свои цели',
      description: 'Четко сформулируйте, какую карьеру вы хотите построить. Установите краткосрочные и долгосрочные цели.',
      tips: [
        'Запишите свои профессиональные цели на 1, 3 и 5 лет',
        'Определите навыки, которые нужно развить',
        'Создайте план действий для достижения целей'
      ]
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Непрерывное обучение',
      description: 'Мир меняется быстро. Постоянно учитесь новому и развивайте свои навыки.',
      tips: [
        'Проходите онлайн-курсы по вашей специальности',
        'Читайте профессиональную литературу',
        'Участвуйте в вебинарах и конференциях',
        'Практикуйте новые навыки на реальных проектах'
      ]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Развивайте нетворкинг',
      description: 'Профессиональные связи открывают множество возможностей.',
      tips: [
        'Посещайте профессиональные мероприятия',
        'Активно используйте LinkedIn и другие профессиональные сети',
        'Помогайте коллегам - это вернется к вам',
        'Поддерживайте связь с бывшими коллегами'
      ]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Создайте личный бренд',
      description: 'Ваша репутация - это ваш главный актив.',
      tips: [
        'Будьте активны в профессиональных сообществах',
        'Делитесь знаниями через блоги или статьи',
        'Участвуйте в open-source проектах',
        'Выступайте на конференциях и митапах'
      ]
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Качество важнее количества',
      description: 'Лучше делать меньше, но качественно.',
      tips: [
        'Фокусируйтесь на результате, а не на процессе',
        'Доводите начатое до конца',
        'Стремитесь к excellence в своей работе',
        'Учитесь на своих ошибках'
      ]
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Будьте проактивны',
      description: 'Не ждите, пока возможности придут к вам - создавайте их сами.',
      tips: [
        'Предлагайте идеи по улучшению процессов',
        'Берите на себя ответственность',
        'Ищите способы приносить больше пользы компании',
        'Не бойтесь выходить из зоны комфорта'
      ]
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Советы по карьере</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Практические рекомендации для успешного карьерного роста
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tips.map((tip, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white">
                  {tip.icon}
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{tip.title}</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{tip.description}</p>
              <ul className="space-y-2">
                {tip.tips.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span className="text-gray-700 dark:text-gray-300">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CareerTips
