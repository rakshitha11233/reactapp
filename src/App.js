import logo from './logo.svg';
import './App.css';
import { Navbar} from './Navbar';
import {Header}  from './Header';
import {Content} from './Content';
import {Login}   from './Login';
import {registration} from './registration';
import {footer} from'./footer';
function App() {
  return (
    <div className="App" name="rakshitha" age="21">

    
      <h1> hello</h1>
     <Header></Header>
     <navbar></navbar>
     <content></content>
     <login></login>
     <footer></footer>
     <registration></registration>
 </div>
  );
}

export default App;
