import './App.css';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from "./pages/Login.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Profile from "./pages/Profile.tsx";
import Settings from "./pages/Settings.tsx";
import LoginForm from "./pages/LoginForm.tsx";

function App(){

  return (
      <BrowserRouter>
          <nav>
              <Link to='/'>Home</Link>
              <Link to='/login'>Login</Link>
              <Link to='/loginform'>LoginForm</Link>
              <Link to='/dashboard'>Dashboard</Link>
              <Link to='/settings'>Settings</Link>
              <Link to='/profile'>Profile</Link>
              <Link to='/profile:pit'>Profile pit</Link>
          </nav>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/loginform' element={<LoginForm/>}/>
            <Route path='/dashboard' element={<Dashboard/>}/>
            <Route path='/settings' element={<Settings/>}/>
            <Route path='/profile' element={<Profile/>}/>
            <Route path='/profile/:name' element={<Profile/>}/>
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