import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

const translationCache: { [key: string]: string } = {}

const useAutoTranslate = (text: string) => {
  const { i18n } = useTranslation()
  const [translatedText, setTranslatedText] = useState(text)
  const [isTranslating, setIsTranslating] = useState(false)

  const translate = useCallback(async () => {
    if (!text || i18n.language === 'ru') {
      setTranslatedText(text)
      return
    }

    const cacheKey = `${text}-${i18n.language}`
    if (translationCache[cacheKey]) {
      setTranslatedText(translationCache[cacheKey])
      return
    }

    // Если текст уже переведен или слишком короткий, не переводим
    if (text.length < 3) {
      setTranslatedText(text)
      return
    }
    
    // Проверяем, является ли текст названием города, валютой или специальными терминами
    const cityNames = ['Бишкек', 'Ош', 'Алматы', 'Москва', 'Санкт-Петербург', 'Лондон', 'Берлин', 'Дубай', 'Париж', 'Нью-Йорк', 'Токио', 'Сеул', 'Варшава', 'Прага', 'Барселона', 'Сидней', 'Анкара', 'Милан', 'Пекин', 'Киев']
    const currencyNames = ['сом', 'рублей', 'долларов', 'евро', 'тенге']
    const specialTerms = ['Junior', 'Middle', 'Senior', 'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Python', 'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Swift', 'Kotlin', 'Dart', 'Rust', 'Vue.js', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js', 'Express', 'Django', 'Flask', 'Laravel', 'Spring', 'ASP.NET', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'Sass', 'Less', 'Webpack', 'Vite', 'Babel', 'ESLint', 'Prettier', 'Git', 'GitHub', 'GitLab', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Google Cloud', 'Firebase', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'GraphQL', 'REST API', 'Microservices', 'DevOps', 'CI/CD', 'Agile', 'Scrum', 'Kanban', 'TDD', 'BDD', 'Unit Testing', 'Integration Testing', 'E2E Testing', 'Jest', 'Cypress', 'Selenium', 'Playwright', 'Figma', 'Sketch', 'Adobe XD', 'Photoshop', 'Illustrator', 'InDesign', 'After Effects', 'Premiere Pro', 'Blender', 'Maya', '3ds Max', 'Cinema 4D', 'Unity', 'Unreal Engine', 'Godot', 'Construct 3', 'GameMaker Studio', 'RPG Maker', 'Twine', 'Ren\'Py', 'GDevelop', 'Scratch', 'Blockly', 'App Inventor', 'Thunkable', 'Bubble', 'Webflow', 'Framer', 'Principle', 'Origami Studio', 'ProtoPie', 'Marvel', 'InVision', 'Zeplin', 'Abstract', 'Avocode', 'Sympli', 'Handoff', 'Figma Dev Mode', 'Sketch Cloud', 'Adobe Creative Cloud', 'Canva', 'Figma Community', 'Dribbble', 'Behance', 'Awwwards', 'CSS Design Awards', 'Site Inspire', 'Mobbin', 'Page Flows', 'UI Movement', 'Collect UI', 'Httpster', 'Landingfolio', 'SaaS Landing Page', 'One Page Love', 'Landing Page Examples']
    
    // Для русского языка не переводим только валюту и специальные термины
    if (i18n.language === 'ru' && (currencyNames.includes(text) || specialTerms.includes(text))) {
      setTranslatedText(text)
      return
    }
    
    // Для английского языка переводим города, валюту и специальные термины
    if (i18n.language === 'en') {
      const cityTranslations: { [key: string]: string } = {
        'Бишкек': 'Bishkek',
        'Ош': 'Osh',
        'Алматы': 'Almaty',
        'Москва': 'Moscow',
        'Санкт-Петербург': 'Saint Petersburg',
        'Лондон': 'London',
        'Берлин': 'Berlin',
        'Дубай': 'Dubai',
        'Париж': 'Paris',
        'Нью-Йорк': 'New York',
        'Токио': 'Tokyo',
        'Сеул': 'Seoul',
        'Варшава': 'Warsaw',
        'Прага': 'Prague',
        'Барселона': 'Barcelona',
        'Сидней': 'Sydney',
        'Анкара': 'Ankara',
        'Милан': 'Milan',
        'Пекин': 'Beijing',
        'Киев': 'Kyiv'
      }
      
      const currencyTranslations: { [key: string]: string } = {
        'сом': 'som',
        'рублей': 'rubles',
        'долларов': 'dollars',
        'евро': 'euros',
        'тенге': 'tenge'
      }
      
      const specialTermsTranslations: { [key: string]: string } = {
        'Junior': 'Junior',
        'Middle': 'Middle',
        'Senior': 'Senior',
        'React': 'React',
        'TypeScript': 'TypeScript',
        'JavaScript': 'JavaScript',
        'HTML': 'HTML',
        'CSS': 'CSS',
        'Node.js': 'Node.js',
        'Python': 'Python',
        'Java': 'Java',
        'C++': 'C++',
        'C#': 'C#',
        'PHP': 'PHP',
        'Ruby': 'Ruby',
        'Go': 'Go',
        'Swift': 'Swift',
        'Kotlin': 'Kotlin',
        'Dart': 'Dart',
        'Rust': 'Rust',
        'Vue.js': 'Vue.js',
        'Angular': 'Angular',
        'Svelte': 'Svelte',
        'Next.js': 'Next.js',
        'Nuxt.js': 'Nuxt.js',
        'Express': 'Express',
        'Django': 'Django',
        'Flask': 'Flask',
        'Laravel': 'Laravel',
        'Spring': 'Spring',
        'ASP.NET': 'ASP.NET',
        'jQuery': 'jQuery',
        'Bootstrap': 'Bootstrap',
        'Tailwind CSS': 'Tailwind CSS',
        'Sass': 'Sass',
        'Less': 'Less',
        'Webpack': 'Webpack',
        'Vite': 'Vite',
        'Babel': 'Babel',
        'ESLint': 'ESLint',
        'Prettier': 'Prettier',
        'Git': 'Git',
        'GitHub': 'GitHub',
        'GitLab': 'GitLab',
        'Docker': 'Docker',
        'Kubernetes': 'Kubernetes',
        'AWS': 'AWS',
        'Azure': 'Azure',
        'Google Cloud': 'Google Cloud',
        'Firebase': 'Firebase',
        'MongoDB': 'MongoDB',
        'PostgreSQL': 'PostgreSQL',
        'MySQL': 'MySQL',
        'Redis': 'Redis',
        'Elasticsearch': 'Elasticsearch',
        'GraphQL': 'GraphQL',
        'REST API': 'REST API',
        'Microservices': 'Microservices',
        'DevOps': 'DevOps',
        'CI/CD': 'CI/CD',
        'Agile': 'Agile',
        'Scrum': 'Scrum',
        'Kanban': 'Kanban',
        'TDD': 'TDD',
        'BDD': 'BDD',
        'Unit Testing': 'Unit Testing',
        'Integration Testing': 'Integration Testing',
        'E2E Testing': 'E2E Testing',
        'Jest': 'Jest',
        'Cypress': 'Cypress',
        'Selenium': 'Selenium',
        'Playwright': 'Playwright',
        'Figma': 'Figma',
        'Sketch': 'Sketch',
        'Adobe XD': 'Adobe XD',
        'Photoshop': 'Photoshop',
        'Illustrator': 'Illustrator',
        'InDesign': 'InDesign',
        'After Effects': 'After Effects',
        'Premiere Pro': 'Premiere Pro',
        'Blender': 'Blender',
        'Maya': 'Maya',
        '3ds Max': '3ds Max',
        'Cinema 4D': 'Cinema 4D',
        'Unity': 'Unity',
        'Unreal Engine': 'Unreal Engine',
        'Godot': 'Godot',
        'Construct 3': 'Construct 3',
        'GameMaker Studio': 'GameMaker Studio',
        'RPG Maker': 'RPG Maker',
        'Twine': 'Twine',
        'Ren\'Py': 'Ren\'Py',
        'GDevelop': 'GDevelop',
        'Scratch': 'Scratch',
        'Blockly': 'Blockly',
        'App Inventor': 'App Inventor',
        'Thunkable': 'Thunkable',
        'Bubble': 'Bubble',
        'Webflow': 'Webflow',
        'Framer': 'Framer',
        'Principle': 'Principle',
        'Origami Studio': 'Origami Studio',
        'ProtoPie': 'ProtoPie',
        'Marvel': 'Marvel',
        'InVision': 'InVision',
        'Zeplin': 'Zeplin',
        'Abstract': 'Abstract',
        'Avocode': 'Avocode',
        'Sympli': 'Sympli',
        'Handoff': 'Handoff',
        'Figma Dev Mode': 'Figma Dev Mode',
        'Sketch Cloud': 'Sketch Cloud',
        'Adobe Creative Cloud': 'Adobe Creative Cloud',
        'Canva': 'Canva',
        'Figma Community': 'Figma Community',
        'Dribbble': 'Dribbble',
        'Behance': 'Behance',
        'Awwwards': 'Awwwards',
        'CSS Design Awards': 'CSS Design Awards',
        'Site Inspire': 'Site Inspire',
        'Mobbin': 'Mobbin',
        'Page Flows': 'Page Flows',
        'UI Movement': 'UI Movement',
        'Collect UI': 'Collect UI',
        'Httpster': 'Httpster',
        'Landingfolio': 'Landingfolio',
        'SaaS Landing Page': 'SaaS Landing Page',
        'One Page Love': 'One Page Love',
        'Landing Page Examples': 'Landing Page Examples'
      }
      
      if (cityNames.includes(text)) {
        setTranslatedText(cityTranslations[text] || text)
        return
      }
      
      if (currencyNames.includes(text)) {
        setTranslatedText(currencyTranslations[text] || text)
        return
      }
      
      if (specialTerms.includes(text)) {
        setTranslatedText(specialTermsTranslations[text] || text)
        return
      }
    }

    setIsTranslating(true)

    // Используем Google Translate API (бесплатный)
    const translateText = async () => {
      try {
        const response = await fetch(
          `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ru&tl=${i18n.language}&dt=t&q=${encodeURI(text)}`
        )
        const data = await response.json()
        const translated = data[0][0][0]
        translationCache[cacheKey] = translated
        setTranslatedText(translated)
      } catch (error) {
        console.error('Translation error:', error)
        setTranslatedText(text) // Fallback to original text on error
      } finally {
        setIsTranslating(false)
      }
    }

    translateText()
  }, [text, i18n.language])

  useEffect(() => {
    translate()
  }, [translate])

  return { translatedText, isTranslating }
}

export default useAutoTranslate