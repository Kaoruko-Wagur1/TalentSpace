import { ArrowLeft, Users, Target, Award, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'

const About = () => {

  const stats = [
    { number: '1000+', label: 'Активных вакансий' },
    { number: '500+', label: 'Успешных трудоустройств' },
    { number: '50+', label: 'Городов' },
    { number: '100+', label: 'Компаний-партнеров' }
  ]

  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Качество',
      description: 'Я тщательно отбираю вакансии и проверяю работодателей, чтобы обеспечить высокое качество предложений.'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Точность',
      description: 'Мои алгоритмы помогают найти именно те вакансии, которые соответствуют вашим навыкам и ожиданиям.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Надежность',
      description: 'Я работаю с проверенными компаниями и предоставляю полную информацию о вакансиях.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Доступность',
      description: 'Моя платформа доступна на русском и английском языках для пользователей по всему миру.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад на главную
          </Link>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            О TalentSpace
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Мы создаем мосты между талантливыми специалистами и компаниями, которые ищут лучших сотрудников.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Моя миссия</h2>
          <p className="text-lg text-gray-600 text-center max-w-4xl mx-auto leading-relaxed">
            Я стремлюсь сделать поиск работы и подбор сотрудников максимально простым и эффективным. 
            Моя платформа объединяет лучших специалистов с ведущими компаниями, создавая возможности 
            для профессионального роста и развития бизнеса.
          </p>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Мои ценности</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Story */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">Моя история</h2>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg leading-relaxed mb-6">
              TalentSpace был основан в 2025 году Кутманом, который столкнулся с проблемами 
              традиционного поиска работы. Я понял, что существующие платформы не учитывают специфику 
              разных регионов и валют, что создает барьеры для международного трудоустройства.
            </p>
            <p className="text-lg leading-relaxed">
              Сегодня я горжусь тем, что создал платформу, которая объединяет специалистов и компании 
              по всему миру, предоставляя точную информацию о зарплатах в местных валютах и учитывая 
              особенности каждого рынка труда.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
