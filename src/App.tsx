import Aside from './components/Aside'
import Card from './components/Card'
import Container from './components/Container'
import DailyBudget from './components/DailyBudget'
import Main from './components/Main'
import SavingsStatus from './components/SavingsStatus'
import SearchInput from './components/SearchInput'
import Typography from './components/Typhograph'
import './index.css'

function App() {
  return (
    <div className='bg-neutral-background min-h-screen'>
      <Container>
        <Aside />
        <Main>
          <SearchInput name="q" />
          <div>
            <Typography variant='body'>
              Olá, Gabriel!
            </Typography>
            <Typography variant='body'>
              Veja como estão suas finanças hoje
            </Typography>
          </div> 
          <section className="grid grid-cols-2 items-stretch gap-6">
            <Card>
              <Card.Header>
                Orçamento diário disponível
              </Card.Header>
              <Card.Body>
                <DailyBudget value={250} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Progresso da Meta financeira
              </Card.Header>
              <Card.Body>
                <SavingsStatus />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Movimentação Financeira
              </Card.Header>
              <Card.Body>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Minhas Contas
              </Card.Header>
              <Card.Body>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
                <p>R$ 200,00</p>
              </Card.Body>
            </Card>
          </section>
        </Main>

      </Container>

    </div>
  )
}

export default App
