import { useState } from 'react'
import CategoryButton from './components/CategoryButton.tsx'
import TableCard from './components/TableCard.tsx'
import ThemeToggle from './components/ThemeToggle.tsx'
import { tables, type Category } from './data/tables.ts'
import './App.css'

type Filter = Category | 'Все'

// Список кнопок собирается из данных, Set убирает повторы
const filters: Filter[] = ['Все', ...new Set(tables.map((table) => table.category))]

export default function App() {
  const [filter, setFilter] = useState<Filter>('Все')

  const visibleTables =
    filter === 'Все' ? tables : tables.filter((table) => table.category === filter)

  return (
    <main>
      <header className="header">
        <h1>Магазин столов</h1>
        <ThemeToggle />
      </header>
      <div className="categories">
        {filters.map((item) => (
          <CategoryButton
            key={item}
            label={item}
            isActive={item === filter}
            onClick={() => setFilter(item)}
          />
        ))}
      </div>
      <div className="catalog">
        {visibleTables.map((table) => (
          <TableCard key={table.id} table={table} />
        ))}
      </div>
    </main>
  )
}
