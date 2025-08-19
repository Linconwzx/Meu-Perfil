import './App.css'
import People from './components/People'


function App() {
  return(
    <div>
      <h1>Trabalhando com propriedades nos componentes</h1>
      <People
        foto = "./public/Cinema.jpg"
        nome = "Lincon dos Santos Queiroz"
        idade = "16 anos"
        data de nascimento = "24 de Março de 2009"
        genero = "Masculino"
        estado = "União Estável"
        telefone = "13997253826"
        email = "linconkkjj@gmail.com"
        cpf = "593830958-14"
        escola = "Ensino Médio na escola Jon Teodoresco e (cursando na Etec de Itanhaém)"
        curso = "DSI (Desenvolvimento de Sistemas)"
        qualidades = "Lindo, Cheiroso, Estiloso e inesquecivel <3"
      />
    </div>
  )
}

export default App