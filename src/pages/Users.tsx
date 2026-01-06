import { useState } from 'react'
import '../styles/components.css'
import './Users.css'

interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  createdAt: string
}

const mockUsers: User[] = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: 'active', createdAt: '2024-01-01' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '用户', status: 'active', createdAt: '2024-01-02' },
  { id: 3, name: '王五', email: 'wangwu@example.com', role: '用户', status: 'inactive', createdAt: '2024-01-03' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', role: '用户', status: 'active', createdAt: '2024-01-04' },
  { id: 5, name: '孙七', email: 'sunqi@example.com', role: '用户', status: 'active', createdAt: '2024-01-05' }
]

export default function Users() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { text: string; className: string }> = {
      active: { text: '活跃', className: 'badge-success' },
      inactive: { text: '未激活', className: 'badge-warning' }
    }
    const { text, className } = statusMap[status] || { text: status, className: 'badge-info' }
    return <span className={`badge ${className}`}>{text}</span>
  }

  return (
    <div className="users">
      <div className="users-header">
        <h1 className="page-title">用户管理</h1>
      </div>

      <div className="users-actions">
        <input
          type="text"
          className="input search-input"
          placeholder="搜索用户..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-primary">添加用户</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>姓名</th>
              <th>邮箱</th>
              <th>角色</th>
              <th>状态</th>
              <th>创建时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{getStatusBadge(user.status)}</td>
                <td>{user.createdAt}</td>
                <td>
                  <button className="btn">编辑</button>
                  <button className="btn btn-danger">删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
