import './App.css';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

function App(){

  return (
      <BrowserRouter>
          <nav>
              <Link to='/'>Home</Link>
              <Link to='/login'>Login</Link>
              <Link to='/dashboard'>Dashboard</Link>
              <Link to='/settings'>Settings</Link>
          </nav>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/login' element={<h1>Login page</h1>}/>
            <Route path='/dashboard' element={<h1>Dashboard page</h1>}/>
            <Route path='/settings' element={<h1>Settings page</h1>}/>
          </Routes>
      </BrowserRouter>
    // <div className="bord">
    //   <Saluta
    //     nome={'Pietro'}
    //     cognome='Rocchio'
    //     cf='RCCPTR01A19H612K'
    //     // studente={true}
    //     // eta={24}
    //     //email='pietro.roccio@gmail.com'
    //   />
    //   <h1>Hello There</h1>
    //   <h2>General Kenobi</h2>
    //   <hr/>
    //   <Counter/>
    //     <Timer/>
    // </div>
  );
}

export default App;