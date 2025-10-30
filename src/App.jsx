import './App.css'
import Categorias from './components/Categorias'
import Card from './components/Cards'
import Banner from './components/Banner'
import { useState } from 'react'

function App() {
  // Hook (variavel de estado)
  const [numCategoriaSelecionada, setNumCategoriaSelecionada] = useState(0);
// forma errada de fazer:
// numCategoriaSelecionada = 1 

//forma correta:
// setNumCategoriaSelecionada(1);
  return (
    <div className="container">
      <Banner />
      <Categorias 
        numCategoriaSelecionada={numCategoriaSelecionada}
        setNumCategoriaSelecionada={setNumCategoriaSelecionada}
      />
      <Card 
        numCategoriaSelecionada={numCategoriaSelecionada}
      /> 
    </div>
  );

};

export default App;