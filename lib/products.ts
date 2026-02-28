export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  ingredients: string[]
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Luminous Elixir Serum',
    description: 'Brightening serum with vitamin C and botanical extracts for radiant, glowing skin.',
    price: 89,
    image: '/images/product-1.jpg',
    category: 'Serums',
    ingredients: ['Vitamin C', 'Hyaluronic Acid', 'Rose Hip Oil', 'Green Tea Extract'],
  },
  {
    id: '2',
    name: 'Silk Renewal Cream',
    description: 'Rich moisturizer with shea butter and plant-based peptides for smooth, supple skin.',
    price: 75,
    image: '/images/product-2.jpg',
    category: 'Moisturizers',
    ingredients: ['Shea Butter', 'Plant Peptides', 'Jojoba Oil', 'Chamomile Extract'],
  },
  {
    id: '3',
    name: 'Essence of Bloom Toner',
    description: 'Balancing toner infused with rose water and botanical essences to prep skin.',
    price: 55,
    image: '/images/product-3.jpg',
    category: 'Toners',
    ingredients: ['Rose Water', 'Witch Hazel', 'Glycerin', 'Lavender Extract'],
  },
  {
    id: '4',
    name: 'Velvet Cleanse Oil',
    description: 'Gentle oil cleanser that melts makeup and impurities without drying skin.',
    price: 65,
    image: '/images/product-4.jpg',
    category: 'Cleansers',
    ingredients: ['Jojoba Oil', 'Sweet Almond Oil', 'Vitamin E', 'Argan Oil'],
  },
  {
    id: '5',
    name: 'Golden Hour Face Mask',
    description: 'Luxurious weekly treatment mask with gold leaf and honey for ultimate glow.',
    price: 85,
    image: '/images/product-5.jpg',
    category: 'Masks',
    ingredients: ['Honey', 'Gold Leaf', 'Kaolin Clay', 'Turmeric Extract'],
  },
  {
    id: '6',
    name: 'Crystal Pure Eye Contour',
    description: 'Delicate eye treatment to brighten and firm the delicate eye area.',
    price: 72,
    image: '/images/product-6.jpg',
    category: 'Eye Care',
    ingredients: ['Caffeine', 'Peptides', 'Vitamin K', 'Arnica Extract'],
  },
  {
    id: '7',
    name: 'Serenity Night Recovery',
    description: 'Intensive overnight treatment for deep nourishment and skin renewal.',
    price: 95,
    image: '/images/product-7.jpg',
    category: 'Night Care',
    ingredients: ['Retinol', 'Bakuchiol', 'Ceramides', 'Sea Fennel Extract'],
  },
  {
    id: '8',
    name: 'Botanical Shield SPF 30',
    description: 'Mineral sunscreen with botanical antioxidants for daily protection.',
    price: 58,
    image: '/images/product-8.jpg',
    category: 'Sun Care',
    ingredients: ['Zinc Oxide', 'Antioxidant Blend', 'Aloe Vera', 'Chamomile Extract'],
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category)
}
