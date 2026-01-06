import { Link, useLocation } from 'react-router-dom'
import './Sidebar.css'

interface MenuItem {
  path: string
  label: string
}

const menuItems: MenuItem[] = [
  { path: '/dashboard', label: '仪表盘' },
  { path: '/users', label: '用户管理' },
  { path: '/settings', label: '设置' }
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">less-ui</h1>
      </div>
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.path} className="sidebar-menu-item">
              <Link
                to={item.path}
                className={`sidebar-link ${
                  location.pathname === item.path ? 'sidebar-link-active' : ''
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
