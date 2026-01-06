import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h2 className="header-title">后台管理系统</h2>
        <div className="header-user">
          <span className="user-name">管理员</span>
        </div>
      </div>
    </header>
  )
}
