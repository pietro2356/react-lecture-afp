import './App.css';
import Counter from './components/Counter';
import Saluta from './components/Saluta';
import Timer from "./components/Timer.tsx";

function App(){

  return (
    <div className="bord">
      <Saluta 
        nome={'Pietro'}
        cognome='Rocchio'
        cf='RCCPTR01A19H612K'
        // studente={true}
        // eta={24}
        //email='pietro.roccio@gmail.com'
      />
      <h1>Hello There</h1>
      <h2>General Kenobi</h2>
      <hr/>
      <Counter/>
        <Timer/>
    </div>
  );
}

export default App;