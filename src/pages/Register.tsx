import { Link } from 'react-router-dom'
import { User, Mail, Lock } from 'lucide-react'
import './Auth.css'

const Register = () => {
  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-card">
            <h1>Регистрация</h1>
            <p className="auth-subtitle">Создайте новый аккаунт</p>

            <form className="auth-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Имя</label>
                  <div className="input-with-icon">
                    <User size={20} />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Иван"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Фамилия</label>
                  <div className="input-with-icon">
                    <User size={20} />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Иванов"
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <div className="input-with-icon">
                  <Mail size={20} />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Пароль</label>
                <div className="input-with-icon">
                  <Lock size={20} />
                  <input
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Повторите пароль</label>
                <div className="input-with-icon">
                  <Lock size={20} />
                  <input
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Я ищу</label>
                <div className="radio-group">
                  <label>
                    <input type="radio" name="role" value="candidate" />
                    Работу (я соискатель)
                  </label>
                  <label>
                    <input type="radio" name="role" value="employer" />
                    Сотрудников (я работодатель)
                  </label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Зарегистрироваться
              </button>
            </form>

            <div className="auth-divider">
              <span>или</span>
            </div>

            <p className="auth-footer">
              Уже есть аккаунт? <Link to="/login">Войти</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register












