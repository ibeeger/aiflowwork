import './App.css'
import Button from './components/Button'
import Card from './components/Card'

/* 简单的 SVG 图标用于演示 */
const PlusIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const SearchIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 14s-5.5-3.5-5.5-7A3.5 3.5 0 0 1 8 4a3.5 3.5 0 0 1 5.5 3c0 3.5-5.5 7-5.5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ShareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5.7 8.7l4.6 2.6M10.3 4.7 5.7 7.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const UserAvatar = () => (
  <img
    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
    alt="avatar"
    style={{ width: '100%', height: '100%', borderRadius: '50%' }}
  />
)

function App() {
  return (
    <div className="demo-container">
      <h2>组件演示</h2>
      <Card type="flex" label="录播课" />
    </div>
  )
}

export default App
