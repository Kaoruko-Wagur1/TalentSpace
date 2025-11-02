import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, X, Edit, Trash2 } from 'lucide-react'

// Review interface
interface Review {
  id: number
  name: string
  position: string
  text: string
  rating: number
}

const Reviews = () => {
  const { t } = useTranslation()
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingReview, setEditingReview] = useState<Review | null>(null)
  const [newReview, setNewReview] = useState({
    name: '',
    position: '',
    text: '',
    rating: 5
  })
  const itemsPerPage = 6

  // Генерируем много отзывов
  const generateReviews = (): Review[] => {
    const reviews: Review[] = []
    const names = [
      'Анна Петрова', 'Михаил Иванов', 'Елена Сидорова', 'Дмитрий Козлов', 'Ольга Морозова',
      'Алексей Волков', 'Мария Новикова', 'Игорь Соколов', 'Светлана Козлова', 'Андрей Смирнов',
      'Наталья Лебедева', 'Владимир Попов', 'Ирина Волкова', 'Павел Новиков', 'Юлия Соколова',
      'Сергей Морозов', 'Татьяна Иванова', 'Андрей Петров', 'Екатерина Сидорова', 'Денис Козлов',
      'Оксана Волкова', 'Артем Новиков', 'Дарья Соколова', 'Константин Морозов', 'Виктория Иванова',
      'Илья Петров', 'Алина Сидорова', 'Роман Козлов', 'Евгения Волкова', 'Максим Новиков',
      'Анна Соколова', 'Дмитрий Морозов', 'Елена Иванова', 'Алексей Петров', 'Мария Сидорова',
      'Игорь Козлов', 'Светлана Волкова', 'Андрей Новиков', 'Наталья Соколова', 'Владимир Морозов',
      'Ирина Иванова', 'Павел Петров', 'Юлия Сидорова', 'Сергей Козлов', 'Татьяна Волкова',
      'Андрей Соколов', 'Наталья Федорова', 'Владимир Лебедев', 'Ирина Попова', 'Павел Козлов'
    ]
    
    const positions = [
      'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'UI/UX Designer', 'Graphic Designer',
      'Project Manager', 'QA Engineer', 'DevOps Engineer', 'Marketing Specialist', 'SMM Manager',
      'Copywriter', 'Data Analyst', 'Game Developer', 'HR Manager', 'Sales Manager',
      'Customer Support', 'Accountant', 'Business Analyst', 'Video Editor', 'Motion Designer',
      'Mobile Developer', 'Product Manager', 'System Administrator', 'Content Manager', 'HR Specialist',
      'Lawyer', 'Architect', 'Doctor', 'Teacher', 'Photographer', 'Chef', 'Translator', 'Journalist',
      'Psychologist', 'Economist', 'Engineer', 'Scientist', 'Artist', 'Musician', 'Writer', 'Consultant'
    ]
    
    const reviewTexts = [
      'Нашла отличную работу через TalentSpace. Процесс поиска был быстрым и удобным.',
      'Платформа помогла найти идеального кандидата для нашей команды.',
      'Отличный сервис для поиска работы. Много актуальных вакансий.',
      'Удобный интерфейс и быстрый отклик от работодателей.',
      'Нашел работу своей мечты благодаря этой платформе.',
      'Профессиональная поддержка и качественные резюме кандидатов.',
      'Рекомендую всем, кто ищет работу или сотрудников.',
      'Большая база вакансий и удобные фильтры поиска.',
      'Платформа помогла найти специалиста с нужными навыками.',
      'Удобный поиск и много интересных предложений.',
      'Платформа помогла найти работу с хорошими условиями.',
      'Отличный сервис для карьерного роста.',
      'Быстро нашел подходящую вакансию по специальности.',
      'Качественные резюме и быстрый отклик от соискателей.',
      'Удобно искать сотрудников по различным критериям.',
      'Отличная платформа для рекрутинга.',
      'Нашел отличного специалиста благодаря фильтрам.',
      'Удобный личный кабинет и хорошие уведомления.',
      'Профессиональный подход к подбору персонала.',
      'Отличный выбор вакансий и удобная навигация.',
      'Платформа помогла найти работу в другой сфере.',
      'Качественная база резюме и удобный поиск.',
      'Быстрый отклик и профессиональное общение.',
      'Рекомендую всем соискателям и работодателям.',
      'Отличный сервис для карьерного развития.'
    ]
    
    // Generate 1000 random reviews
    for (let i = 1; i <= 1000; i++) {
      const name = names[Math.floor(Math.random() * names.length)]
      const position = positions[Math.floor(Math.random() * positions.length)]
      const text = reviewTexts[Math.floor(Math.random() * reviewTexts.length)]
      const rating = Math.floor(Math.random() * 2) + 4 // 4 or 5 stars only
       
      reviews.push({
        id: Date.now() - (1000 - i) * 1000, // Generate decreasing timestamps so newer reviews have higher IDs
        name,
        position,
        text,
        rating
      })
    }
    return reviews
  }

  // Сохраняем отзывы в localStorage при изменении
  const [reviews, setReviews] = useState<Review[]>(() => {
    // Clear any existing localStorage data to ensure clean reviews
    localStorage.removeItem('reviews')
    return generateReviews()
  })

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews))
  }, [reviews])

  const [sortByNewest, setSortByNewest] = useState(true) // Start with newest reviews first

  // Sort reviews by date (newest first) when sortByNewest is true
  const sortedReviews = useMemo(() => {
    if (sortByNewest) {
      // Sort by id in descending order (newest first)
      return [...reviews].sort((a, b) => b.id - a.id)
    }
    return reviews
  }, [reviews, sortByNewest])

  // Update displayedReviews to use sortedReviews
  const totalPages = Math.ceil(sortedReviews.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const displayedReviews = sortedReviews.slice(startIndex, endIndex)

  // Handle adding a new review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (newReview.name && newReview.text) {
      const review = {
        id: Date.now(),
        ...newReview
      }
      setReviews([...reviews, review])
      setNewReview({ name: '', position: '', text: '', rating: 5 })
      setShowAddForm(false)
      // Reset to first page when adding new review and ensure newest first sorting
      setCurrentPage(1)
      setSortByNewest(true)
    }
  }

  // Handle editing a review
  const handleEditReview = (review: Review) => {
    setEditingReview(review)
    setNewReview({
      name: review.name,
      position: review.position,
      text: review.text,
      rating: review.rating
    })
    setShowAddForm(true)
  }

  // Handle updating an existing review
  const handleUpdateReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingReview && newReview.name && newReview.text) {
      setReviews(reviews.map(review => 
        review.id === editingReview.id ? { ...review, ...newReview } : review
      ))
      setEditingReview(null)
      setNewReview({ name: '', position: '', text: '', rating: 5 })
      setShowAddForm(false)
    }
  }

  // Handle deleting a review
  const handleDeleteReview = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этот отзыв?')) {
      setReviews(reviews.filter(review => review.id !== id))
    }
  }

  // Handle page change for pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  // Render star rating based on rating value
  const renderStars = (rating: number) => {
    // Display the exact number of stars based on rating with better visibility
    switch (rating) {
      case 5:
        return <span className="text-yellow-400 font-semibold text-2xl">★★★★★</span>
      case 4:
        return <span className="text-yellow-400 font-semibold text-2xl">★★★★☆</span>
      case 3:
        return <span className="text-yellow-400 font-semibold text-2xl">★★★☆☆</span>
      case 2:
        return <span className="text-yellow-400 font-semibold text-2xl">★★☆☆☆</span>
      case 1:
        return <span className="text-yellow-400 font-semibold text-2xl">★☆☆☆☆</span>
      default:
        return <span className="text-yellow-400 font-semibold text-2xl">★★★★★</span>
    }
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {t('home.reviews')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedReviews.map((review: Review) => (
            <div key={review.id} className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-xl relative group transition-colors duration-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{review.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{review.position}</p>
                </div>
              </div>
              
              <div className="mb-4">
                {renderStars(review.rating)}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">{review.text}</p>
            </div>
          ))}
        </div>

        {/* Пагинация */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 gap-2">
            <button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {t('common.previous')}
            </button>
            
            <button
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {t('common.next')}
            </button>
          </div>
        )}

        {/* Кнопка "Написать отзыв" */}
        <div className="text-center mt-6 sm:mt-8">
          <button
            onClick={() => {
              setEditingReview(null)
              setNewReview({ name: '', position: '', text: '', rating: 5 })
              setShowAddForm(true)
            }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            {t('home.writeReview')}
          </button>
        </div>

        {/* Форма добавления/редактирования отзыва */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {editingReview ? t('editReview') : t('addReview')}
                </h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={editingReview ? handleUpdateReview : handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('name')}
                  </label>
                  <input
                    type="text"
                    value={newReview.name}
                    onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('position')}
                  </label>
                  <input
                    type="text"
                    value={newReview.position}
                    onChange={(e) => setNewReview({...newReview, position: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('rating')}
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className="text-2xl focus:outline-none"
                      >
                        {star <= newReview.rating ? (
                          <span className="text-yellow-400">★</span>
                        ) : (
                          <span className="text-gray-300">☆</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('review')}
                  </label>
                  <textarea
                    value={newReview.text}
                    onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    required
                  />
                </div>
                
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
                  >
                    {editingReview ? t('save') : t('add')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Reviews