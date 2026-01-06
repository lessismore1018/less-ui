import '../styles/components.css'
import './Dashboard.css'

interface StatCardProps {
  title: string
  value: string | number
  color: string
}

function StatCard({ title, value, color }: StatCardProps) {
  return (
    <div className="stat-card card">
      <h3 className="stat-title">{title}</h3>
      <p className={`stat-value ${color}`}>{value}</p>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="page-title">仪表盘</h1>
      </div>

      <div className="stats-grid">
        <StatCard title="总用户数" value="1,234" color="color-primary" />
        <StatCard title="活跃用户" value="567" color="color-success" />
        <StatCard title="今日访问" value="89" color="color-info" />
        <StatCard title="待处理事项" value="12" color="color-warning" />
      </div>

      <div className="dashboard-section">
        <div className="card">
          <h3 className="section-title">最近活动</h3>
          <table className="table">
            <thead>
              <tr>
                <th>用户</th>
                <th>操作</th>
                <th>时间</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>张三</td>
                <td>登录系统</td>
                <td>2024-01-06 10:30</td>
              </tr>
              <tr>
                <td>李四</td>
                <td>更新资料</td>
                <td>2024-01-06 09:15</td>
              </tr>
              <tr>
                <td>王五</td>
                <td>创建订单</td>
                <td>2024-01-06 08:45</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
