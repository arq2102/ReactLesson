import type { Table } from '../data/tables.ts'

type TableCardProps = {
  table: Table
}

const priceFormat = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export default function TableCard({ table }: TableCardProps) {
  const { name, category, material, size, price, color, inStock, description } = table

  return (
    <article className="card">
      {/* Вместо фото — простой рисунок стола в цвете товара */}
      <svg className="picture" viewBox="0 0 200 120" aria-hidden="true">
        <rect x="20" y="35" width="160" height="14" rx="3" fill={color} />
        <rect x="32" y="49" width="10" height="55" fill={color} />
        <rect x="158" y="49" width="10" height="55" fill={color} />
      </svg>
      <p className="category">{category}</p>
      <h2>{name}</h2>
      <p>{description}</p>
      <p className="details">
        {material}
        <br />
        {size.width} × {size.depth} × {size.height} см
      </p>
      <p className="price">{priceFormat.format(price)}</p>
      <p className={inStock ? 'stock' : 'stock out'}>
        {inStock ? 'В наличии' : 'Нет в наличии'}
      </p>
    </article>
  )
}
