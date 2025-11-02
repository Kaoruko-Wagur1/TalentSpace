import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Phone, Mail } from 'lucide-react'
import { FaTelegram, FaWhatsapp } from 'react-icons/fa'

const Contact = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            {t('common.back')}
          </Link>
        </div>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            {t('footer.contact')}
          </h1>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg space-y-6">
            <div className="text-center mb-8">
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Свяжитесь с нами любым удобным способом
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="https://wa.me/996220913965"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <FaWhatsapp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">WhatsApp</h3>
                  <p className="text-gray-600 dark:text-gray-300">+996 220 91-39-65</p>
                </div>
              </a>

              <a
                href="https://t.me/Kaoruko_Waguri123"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
                  <FaTelegram className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Telegram</h3>
                  <p className="text-gray-600 dark:text-gray-300">@Kaoruko_Waguri123</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Телефон</h3>
                  <p className="text-gray-600 dark:text-gray-300">+996 220 91-39-65</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
