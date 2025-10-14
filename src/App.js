import logo from './logo.svg';
import './App.css';
import Home from './pages/Home/Home';
import Game from './pages/Game/Game';
import { HashRouter as Router, Route, Routes, Link } from 'react-router-dom';

function App() {
  return (

    <Router>
      <div className="App">
        {/* <nav style={{ padding: 12, display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#8c6700', fontWeight: 700 }}>Home</Link>
          <Link to="/game" style={{ textDecoration: 'none', color: '#8c6700', fontWeight: 700 }}>Game</Link>
        </nav> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game" element={<Game />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


