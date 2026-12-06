import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'
import Menu from './components/Menu';
import Registro from './components/Registro';
import Consulta from './components/Consulta';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Menu />} />
        <Route path='/registro' element={<Registro />} />
        <Route path='/consulta' element={<Consulta />} />
      </Routes>
    </Router>
  );
}

export default App;
