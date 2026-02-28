import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight animate-slide-down">
              Luxury Skincare
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance animate-slide-up">
              Discover our collection of premium skincare products crafted with natural ingredients and sustainable practices.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay">
            <Link href="/products">
              <Button size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform duration-300">
                Shop Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto hover:scale-105 transition-transform duration-300">
                Learn Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="text-center space-y-4 animate-slide-down">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Featured Products
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Explore our most beloved skincare essentials designed to transform your routine.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => {
                const delayClass = index === 0 ? 'animate-fade-in' : index === 1 ? 'animate-fade-in-delay-100' : index === 2 ? 'animate-fade-in-delay-200' : 'animate-fade-in-delay-300'
                return (
                  <div key={product.id} className={delayClass}>
                    <ProductCard product={product} />
                  </div>
                )
              })}
            </div>

            <div className="text-center">
              <Link href="/products">
                <Button variant="outline" size="lg">
                  View All Products
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4 text-center animate-fade-in hover:translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-secondary rounded-lg mx-auto flex items-center justify-center hover:scale-110 transition-transform duration-300">
              <span className="text-lg font-semibold text-secondary-foreground">🌿</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Natural Ingredients
            </h3>
            <p className="text-muted-foreground">
              Carefully selected botanical extracts and pure essential oils for optimal results.
            </p>
          </div>

          <div className="space-y-4 text-center animate-fade-in-delay-100 hover:translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-secondary rounded-lg mx-auto flex items-center justify-center hover:scale-110 transition-transform duration-300">
              <span className="text-lg font-semibold text-secondary-foreground">♻️</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Sustainable
            </h3>
            <p className="text-muted-foreground">
              Eco-conscious packaging and ethical sourcing for a better planet.
            </p>
          </div>

          <div className="space-y-4 text-center animate-fade-in-delay-200 hover:translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-secondary rounded-lg mx-auto flex items-center justify-center hover:scale-110 transition-transform duration-300">
              <span className="text-lg font-semibold text-secondary-foreground">✨</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Clinically Proven
            </h3>
            <p className="text-muted-foreground">
              Results-driven formulations tested for safety and efficacy on all skin types.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h2 className="font-serif text-4xl md:text-5xl font-bold">
                Ready to Transform Your Skincare?
              </h2>
              <p className="text-lg opacity-90 max-w-xl mx-auto">
                Join thousands of customers who've discovered their best skin with ÉLAN.
              </p>
            </div>
            <Link href="/products">
              <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform duration-300">
                Start Shopping
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
