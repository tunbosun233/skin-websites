'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { ShoppingBag } from 'lucide-react'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="group space-y-4">
      {/* Product Image */}
      <Link href={`/product/${product.id}`}>
        <div className="relative bg-muted rounded-lg overflow-hidden aspect-square">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        </div>
      </Link>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-secondary uppercase tracking-wider">
          {product.category}
        </p>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <p className="text-lg font-semibold text-foreground">
            ${product.price}
          </p>
        </div>
      </div>

      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        className="w-full"
        variant={added ? 'secondary' : 'outline'}
      >
        <ShoppingBag className="w-4 h-4 mr-2" />
        {added ? 'Added!' : 'Add to Cart'}
      </Button>
    </div>
  )
}
