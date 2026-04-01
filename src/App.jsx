import './App.css'
import Greeting from './Greeting'
import Button from './Button';

function App() {
  return (
    <div>
      <Greeting names="Sara" variant="sara" />
      <Greeting names="Cahal" variant="cahal" />
      <Greeting names="Edite" variant="edite" />
      <Button />
    </div>
  );
};
  


export default App;
