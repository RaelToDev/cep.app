
import './App.css'
import { Input } from './componets/input'

function App() {


  return (
    <>

    <h1>Teste CEP</h1>
      <Input label="CEP" name="cep" id="cep" />

      <label htmlFor="cep">CEP:</label>
      <input type="text" name="cep" id="cep" /> <br />

      <label htmlFor="logradouro">Logradouro:</label>
      <input type="text" name="logradouro" id="logradouro" />

    </>
  )
}

export default App
