export type Category = 'Обеденный' | 'Письменный' | 'Журнальный' | 'Компьютерный' | 'Раскладной'

export type Table = {
  id: number
  name: string
  category: Category
  material: string
  /** Размеры в сантиметрах */
  size: { width: number; depth: number; height: number }
  /** Цена в рублях */
  price: number
  color: string
  inStock: boolean
  description: string
}

// Демо-данные: цены, размеры и названия вымышленные
export const tables: Table[] = [
  {
    id: 1,
    name: 'Стол обеденный «Дубрава»',
    category: 'Обеденный',
    material: 'Массив дуба',
    size: { width: 160, depth: 90, height: 75 },
    price: 42900,
    color: '#a8743f',
    inStock: true,
    description: 'Крепкий стол на шесть человек с масляным покрытием.',
  },
  {
    id: 2,
    name: 'Стол письменный «Норд»',
    category: 'Письменный',
    material: 'ЛДСП и металл',
    size: { width: 120, depth: 60, height: 75 },
    price: 8990,
    color: '#d9c7a7',
    inStock: true,
    description: 'Лаконичный стол для учёбы и работы из дома.',
  },
  {
    id: 3,
    name: 'Стол журнальный «Орбита»',
    category: 'Журнальный',
    material: 'МДФ, шпон ореха',
    size: { width: 80, depth: 80, height: 45 },
    price: 12500,
    color: '#6b4428',
    inStock: false,
    description: 'Низкий столик для гостиной.',
  },
  {
    id: 4,
    name: 'Стол компьютерный «Пиксель»',
    category: 'Компьютерный',
    material: 'ЛДСП, стальной каркас',
    size: { width: 140, depth: 70, height: 76 },
    price: 15990,
    color: '#3a3d42',
    inStock: true,
    description: 'Широкая столешница под два монитора и кабель-канал.',
  },
  {
    id: 5,
    name: 'Стол раскладной «Гость»',
    category: 'Раскладной',
    material: 'Берёзовая фанера',
    size: { width: 110, depth: 70, height: 74 },
    price: 10400,
    color: '#c99b62',
    inStock: true,
    description: 'Складывается и убирается, когда гости разошлись.',
  },
]
