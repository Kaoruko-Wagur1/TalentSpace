import React from 'react'
import { useTranslation } from 'react-i18next'

// Props for the TranslatedText component
interface TranslatedTextProps {
  children: string
  as?: React.ElementType
  className?: string
}

// Component that automatically translates text content
const TranslatedText: React.FC<TranslatedTextProps> = ({ children, as: Component = 'span', className }) => {
  const { t } = useTranslation()
  
  // Translate the children content
  const translatedText = t(children)
  
  // Render the component with translated text
  return (
    <Component className={className}>
      {translatedText}
    </Component>
  )
}

export default TranslatedText