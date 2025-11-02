import { useTranslation } from 'react-i18next'
import { Briefcase, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-8 sm:py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Briefcase size={24} />
                <Link to="/" className="text-xl font-bold hover:text-purple-400 transition-colors">TalentSpace</Link>
            </div>
            <p className="text-gray-400 dark:text-gray-500 mb-4">
              {t('home.aboutText')}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.about')}</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">{t('footer.about')}</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">{t('footer.contact')}</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">{t('footer.privacy')}</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-white transition-colors">{t('footer.terms')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Для соискателей</h3>
            <ul className="space-y-2">
              <li><Link to="/jobs" className="text-gray-400 hover:text-white transition-colors">{t('navigation.jobs')}</Link></li>
              <li><Link to="/create-resume" className="text-gray-400 hover:text-white transition-colors">{t('navigation.createResume')}</Link></li>
              <li><Link to="/career-tips" className="text-gray-400 hover:text-white transition-colors">Советы по карьере</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Для работодателей</h3>
            <ul className="space-y-2">
              <li><Link to="/find-employees" className="text-gray-400 hover:text-white transition-colors">{t('navigation.findEmployees')}</Link></li>
              <li><Link to="/reviews" className="text-gray-400 hover:text-white transition-colors">Отзывы</Link></li>
              <li><Link to="/why-us" className="text-gray-400 hover:text-white transition-colors">Почему выбирают нас</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm sm:text-base">
              © 2025 TalentSpace. {t('footer.rights')}
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://wa.me/996220913965" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+996 220 91-39-65</span>
              </a>
              <a 
                href="https://t.me/Kaoruko_Waguri123" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <span>Telegram: Kaoruko_Waguri123</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

