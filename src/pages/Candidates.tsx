import { Link } from 'react-router-dom'
import { MapPin, Briefcase, User, Star } from 'lucide-react'
import './Candidates.css'

const Candidates = () => {
  const candidates = [
    {
      id: 1,
      name: 'Анна Иванова',
      position: 'Frontend Developer',
      location: 'Москва',
      experience: '5 лет',
      skills: ['React', 'TypeScript', 'Node.js'],
      rating: 4.9,
    },
    {
      id: 2,
      name: 'Дмитрий Петров',
      position: 'UX/UI Designer',
      location: 'Санкт-Петербург',
      experience: '3 года',
      skills: ['Figma', 'Adobe XD', 'Prototyping'],
      rating: 4.8,
    },
    {
      id: 3,
      name: 'Мария Сидорова',
      position: 'Product Manager',
      location: 'Екатеринбург',
      experience: '4 года',
      skills: ['Agile', 'Scrum', 'Product Strategy'],
      rating: 4.7,
    },
    {
      id: 4,
      name: 'Иван Козлов',
      position: 'Backend Developer',
      location: 'Казань',
      experience: '6 лет',
      skills: ['Python', 'Django', 'PostgreSQL'],
      rating: 4.9,
    },
    {
      id: 5,
      name: 'Елена Волкова',
      position: 'Marketing Manager',
      location: 'Новосибирск',
      experience: '4 года',
      skills: ['SMM', 'Content Marketing', 'Analytics'],
      rating: 4.6,
    },
    {
      id: 6,
      name: 'Алексей Новиков',
      position: 'DevOps Engineer',
      location: 'Ростов-на-Дону',
      experience: '5 лет',
      skills: ['Docker', 'Kubernetes', 'AWS'],
      rating: 4.8,
    },
    {
      id: 7,
      name: 'Айнура Жумалиева',
      position: 'Frontend Developer',
      location: 'Бишкек',
      experience: '3 года',
      skills: ['React', 'Vue.js', 'JavaScript'],
      rating: 4.7,
    },
    {
      id: 8,
      name: 'Айбек Сатаров',
      position: 'Full-Stack Developer',
      location: 'Бишкек',
      experience: '4 года',
      skills: ['Node.js', 'React', 'MongoDB'],
      rating: 4.8,
    },
    {
      id: 9,
      name: 'Айгерим Исаева',
      position: 'Marketing Specialist',
      location: 'Бишкек',
      experience: '2 года',
      skills: ['SMM', 'Content Creation', 'SEO'],
      rating: 4.5,
    },
  ]

  return (
    <div className="candidates-page">
      <div className="container">
        <h1 className="page-title">Кандидаты</h1>

        <div className="candidates-layout">
          <aside className="filters">
            <div className="filter-section">
              <h3>Фильтры</h3>

              <div className="filter-group">
                <label>Специализация</label>
                <select className="form-input">
                  <option>Все специальности</option>
                  <option>Разработка</option>
                  <option>Дизайн</option>
                  <option>Менеджмент</option>
                  <option>Маркетинг</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Опыт работы</label>
                <select className="form-input">
                  <option>Любой</option>
                  <option>Нет опыта</option>
                  <option>1-3 года</option>
                  <option>3-5 лет</option>
                  <option>5+ лет</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Город</label>
                <select className="form-input">
                  <option>Все города</option>
                  <option>Бишкек</option>
                  <option>Москва</option>
                  <option>Санкт-Петербург</option>
                  <option>Екатеринбург</option>
                </select>
              </div>

              <button className="btn btn-primary">Применить фильтры</button>
            </div>
          </aside>

          <div className="candidates-list">
            <p className="results-count">
              Найдено: {candidates.length} кандидатов
            </p>

            <div className="candidates-grid">
              {candidates.map((candidate) => (
                <Link key={candidate.id} to={`/candidates/${candidate.id}`}>
                  <div className="candidate-card">
                    <div className="candidate-header">
                      <div className="candidate-avatar">
                        <User size={40} />
                      </div>
                      <div>
                        <h3>{candidate.name}</h3>
                        <p className="position">{candidate.position}</p>
                      </div>
                    </div>

                    <div className="divider" />

                    <div className="candidate-info">
                      <div className="info-item">
                        <MapPin size={16} />
                        <span>{candidate.location}</span>
                      </div>
                      <div className="info-item">
                        <Briefcase size={16} />
                        <span>{candidate.experience}</span>
                      </div>
                      <div className="info-item rating">
                        <Star size={16} fill="#FFD700" color="#FFD700" />
                        <span>{candidate.rating}</span>
                      </div>
                    </div>

                    <div className="skills">
                      {candidate.skills.slice(0, 3).map((skill, index) => (
                        <span key={index} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Candidates
