import { User, MapPin, Mail, Phone } from 'lucide-react'
import './Profile.css'

const Profile = () => {
  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="page-title">Мой профиль</h1>

        <div className="profile-layout">
          <div className="profile-sidebar">
            <div className="card">
              <div className="profile-avatar">
                <User size={80} />
              </div>
              <h3>Иван Иванов</h3>
              <p className="profile-title">Frontend разработчик</p>
              <button className="btn btn-secondary">Редактировать профиль</button>
            </div>

            <div className="card">
              <h4>Контактная информация</h4>
              <div className="divider" />
              <div className="contact-info">
                <div className="contact-item">
                  <Mail size={16} />
                  <span>ivan@example.com</span>
                </div>
                <div className="contact-item">
                  <Phone size={16} />
                  <span>+7 (999) 123-45-67</span>
                </div>
                <div className="contact-item">
                  <MapPin size={16} />
                  <span>Москва</span>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-content">
            <div className="card">
              <h3>О себе</h3>
              <div className="divider" />
              <p>
                Опытный Frontend разработчик с более чем 5 годами опыта создания современных веб-приложений. 
                Специализируюсь на React, TypeScript и современных инструментах разработки.
              </p>
            </div>

            <div className="card">
              <div className="card-header">
                <h3>Мои навыки</h3>
                <button className="btn btn-primary btn-small">Добавить</button>
              </div>
              <div className="divider" />
              <div className="skills-list">
                <span className="skill-tag large">React</span>
                <span className="skill-tag large">TypeScript</span>
                <span className="skill-tag large">JavaScript</span>
                <span className="skill-tag large">HTML/CSS</span>
                <span className="skill-tag large">Node.js</span>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3>Опыт работы</h3>
                <button className="btn btn-primary btn-small">Добавить</button>
              </div>
              <div className="divider" />
              <div className="experience-item">
                <h4>Senior Frontend Developer</h4>
                <p className="company">TechCorp</p>
                <p className="date">2020 - Настоящее время</p>
                <p>
                  Разработка и поддержка веб-приложений на React. Управление командой из 5 разработчиков.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile












