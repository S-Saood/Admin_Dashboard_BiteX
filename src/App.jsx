import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <Sidebar />
      <div className='main-content'>
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;