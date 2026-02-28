'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getProductById } from '@/lib/products'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { notFound } from 'next/navigation'

interface ProductDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  return <ProductDetailContent product={product} />
}

function ProductDetailContent({ product }: { product: any }) {
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const incrementQuantity = () => setQuantity((q) => q + 1)
  const decrementQuantity = () => setQuantity((q) => (q > 1 ? q - 1 : 1))

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="flex items-center justify-center">
            <div className="w-full bg-muted rounded-lg overflow-hidden aspect-square relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-secondary uppercase tracking-wider">
                {product.category}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold text-foreground">
                ${product.price}
              </p>
            </div>

            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground text-lg">
                {product.description}
              </p>
            </div>

            {/* Ingredients */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground text-lg">
                Key Ingredients
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {product.ingredients.map((ingredient: string, idx: number) => (
                  <div
                    key={idx}
                    className="bg-muted rounded-lg p-3 text-center text-sm text-foreground"
                  >
                    {ingredient}
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 border border-border rounded-lg w-fit p-1">
                <button
                  onClick={decrementQuantity}
                  className="px-3 py-1 hover:bg-muted transition-colors"
                >
                  −
                </button>
                <span className="px-4 py-1 font-semibold text-foreground min-w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={incrementQuantity}
                  className="px-3 py-1 hover:bg-muted transition-colors"
                >
                  +
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                size="lg"
                className="w-full"
                variant={added ? 'secondary' : 'default'}
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </Button>
            </div>

            {/* Product Details */}
            <div className="border-t border-border pt-8 space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Benefits</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Dermatologist tested and approved</li>
                  <li>• Suitable for all skin types</li>
                  <li>• Cruelty-free and vegan formula</li>
                  <li>• Eco-friendly sustainable packaging</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Usage</h4>
                <p className="text-sm text-muted-foreground">
                  Apply a small amount to clean skin and massage gently. Use morning and night for best results. Patch test before first use.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
