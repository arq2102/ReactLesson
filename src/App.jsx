import TableCard from './components/TableCard.jsx'
import { tables } from './data/tables.js'
import './App.css'

export default function App() {
  return (
    <main>
      <h1>Магазин столов</h1>
      <div className="catalog">
        {tables.map((table) => (
          <TableCard key={table.id} table={table} />
        ))}
      </div>
    </main>
  )
}
