import { useState } from 'react'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/input'
import Card from './components/card'
import Alert from './components/alert'

export default function App() {
  const [email, setEmail] = useState('')
  const emailInvalido = email.length > 0 && !email.includes('@')

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        <h1 className="text-3xl font-bold text-gray-900">Design System com Tailwind</h1>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Button</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
            <Button size="sm">Pequeno</Button>
            <Button size="lg">Grande</Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Badge</h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="success">Ativo</Badge>
            <Badge variant="danger">Erro</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="info">Novo</Badge>
          </div>
        </section>

        <section className="flex max-w-sm flex-col gap-3">
          <h2 className="text-xl font-semibold">Input</h2>
          <Input label="Nome" placeholder="Digite seu nome" />
          <Input
            label="E-mail"
            placeholder="voce@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailInvalido ? 'E-mail precisa ter @' : ''}
          />
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Card</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <Card titulo="Curso de React" descricao="Aprenda componentes, props e estado.">
              <div className="flex items-center justify-between">
                <Badge variant="success">Disponível</Badge>
                <Button size="sm">Ver mais</Button>
              </div>
            </Card>
            <Card titulo="Curso de Tailwind" descricao="Estilização rápida com classes utilitárias.">
              <div className="flex items-center justify-between">
                <Badge variant="warning">Em breve</Badge>
                <Button size="sm" variant="outline">Avise-me</Button>
              </div>
            </Card>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Alert</h2>
          <Alert variant="success">Cadastro realizado com sucesso!</Alert>
          <Alert variant="error">Não foi possível salvar os dados.</Alert>
          <Alert variant="warning">Sua sessão vai expirar em 5 minutos.</Alert>
        </section>
      </div>
    </main>
  )
}