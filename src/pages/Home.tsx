import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Code, TrendingUp, Users, Zap, DollarSign, Search, MapPin } from 'lucide-react'
import { CITIES } from '../types'
import Reviews from '../components/Reviews'

const Home = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const [category, setCategory] = useState('')

  const handleFindJob = () => {
    navigate('/jobs')
  }

  const handleFindEmployee = () => {
    navigate('/find-employees')
  }

  // Маппинг категорий
  const handleCategoryClick = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'IT': 'IT',
      'Маркетинг': 'Marketing', 
      'Продажи': 'Sales',
      'Финансы': 'Finance',
      'Дизайн': 'Design',
      'Менеджмент': 'Management'
    }
    
    const mappedCategory = categoryMap[category] || category
    navigate(`/jobs?category=${mappedCategory}`)
  }

  const handleCityClick = (city: string) => {
    navigate(`/jobs?city=${city}`)
  }

  const categories = [
    { id: 1, icon: <Code className="w-8 h-8" />, title: t('home.categories.it'), count: 1240, color: 'from-blue-500 to-purple-600' },
    { id: 2, icon: <TrendingUp className="w-8 h-8" />, title: t('home.categories.marketing'), count: 856, color: 'from-green-500 to-teal-600' },
    { id: 3, icon: <Users className="w-8 h-8" />, title: t('home.categories.sales'), count: 634, color: 'from-orange-500 to-red-600' },
    { id: 4, icon: <DollarSign className="w-8 h-8" />, title: t('home.categories.finance'), count: 421, color: 'from-purple-500 to-indigo-600' },
    { id: 5, icon: <Code className="w-8 h-8" />, title: t('home.categories.design'), count: 567, color: 'from-pink-500 to-rose-600' },
    { id: 6, icon: <Users className="w-8 h-8" />, title: t('home.categories.management'), count: 280, color: 'from-indigo-500 to-blue-600' },
  ]

  const popularCities = CITIES.slice(0, 15)

  const benefits = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: t('home.benefits.fastSearch.title'),
      description: t('home.benefits.fastSearch.description')
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: t('home.benefits.security.title'),
      description: t('home.benefits.security.description')
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: t('home.benefits.database.title'),
      description: t('home.benefits.database.description')
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: t('home.benefits.quality.title'),
      description: t('home.benefits.quality.description')
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-800 dark:to-blue-900 text-white transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              {t('home.title')}
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-purple-100">
              {t('home.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-6 sm:mt-8">
              <button
                onClick={handleFindJob}
                className="bg-white dark:bg-gray-800 text-purple-600 dark:text-purple-400 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-lg"
              >
                {t('home.findJob')}
              </button>
              <button
                onClick={handleFindEmployee}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 dark:hover:bg-gray-800 dark:hover:border-gray-600 transition-colors"
              >
                {t('home.findEmployee')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Professions */}
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-900 dark:text-white">
            {t('home.popularProfessions')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <div key={cat.id} className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${cat.color} flex items-center justify-center text-white mb-4`}>
                  {cat.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{cat.title}</h3>
                <button
                  onClick={() => handleCategoryClick(cat.title)}
                  className="mt-4 text-purple-600 font-medium group-hover:underline"
                >
                  {t('home.details')} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Cities */}
      <div className="py-16 bg-gray-100 dark:bg-gray-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-900 dark:text-white">
            {t('home.popularCities')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {popularCities.map((cityName, index) => (
              <button
                key={index}
                onClick={() => handleCityClick(cityName)}
                className="bg-white dark:bg-gray-700 rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-600"
              >
                <MapPin className="w-5 h-5 text-purple-600 mx-auto mb-2" />
                <span className="text-gray-900 dark:text-white font-medium">{t(`cities.${cityName}`)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="bg-gray-100 dark:bg-gray-800 py-16 transition-colors duration-200">
        <Reviews />
      </div>

      {/* Benefits */}
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-900 dark:text-white">
            {t('home.benefits.title')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="bg-gray-100 dark:bg-gray-800 py-16 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t('home.aboutUs')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-6">
              {t('home.aboutText')}
            </p>
            <button
              onClick={() => navigate('/about')}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              {t('home.learnMore')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home