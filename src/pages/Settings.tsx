import { useState } from 'react'
import '../styles/components.css'
import './Settings.css'

interface SettingsForm {
  siteName: string
  siteDescription: string
  email: string
  notifications: boolean
  language: string
}

export default function Settings() {
  const [form, setForm] = useState<SettingsForm>({
    siteName: 'less-ui',
    siteDescription: '极简后台管理模板',
    email: 'admin@example.com',
    notifications: true,
    language: 'zh-CN'
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('保存设置:', form)
    alert('设置已保存')
  }

  return (
    <div className="settings">
      <div className="settings-header">
        <h1 className="page-title">设置</h1>
      </div>

      <div className="settings-content">
        <div className="card">
          <h3 className="section-title">基本设置</h3>
          <form className="settings-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="siteName">
                站点名称
              </label>
              <input
                id="siteName"
                name="siteName"
                type="text"
                className="input"
                value={form.siteName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="siteDescription">
                站点描述
              </label>
              <textarea
                id="siteDescription"
                name="siteDescription"
                className="input"
                value={form.siteDescription}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                管理员邮箱
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="input"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="language">
                语言
              </label>
              <select
                id="language"
                name="language"
                className="input"
                value={form.language}
                onChange={handleChange}
              >
                <option value="zh-CN">简体中文</option>
                <option value="en-US">English</option>
              </select>
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  name="notifications"
                  type="checkbox"
                  checked={form.notifications}
                  onChange={handleChange}
                />
                <span>启用通知</span>
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                保存设置
              </button>
              <button type="button" className="btn">
                取消
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
