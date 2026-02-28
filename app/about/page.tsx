'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Heart, Leaf, Sparkles } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/10 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-foreground mb-6">
            About <span className="font-semibold">ÉLAN SKIN</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Crafting transformative skincare experiences through nature's most powerful ingredients
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-light mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ÉLAN SKIN was born from a passion for clean, effective skincare. We believe that luxury doesn't have to come at the expense of your skin's health or the environment.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every product is carefully formulated with premium botanical extracts, essential oils, and naturally-derived ingredients. We refuse to compromise on quality, transparency, or sustainability.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to help you achieve radiant, healthy skin while respecting both your body and the planet.
              </p>
            </div>
            <div className="bg-secondary/20 rounded-lg h-80 flex items-center justify-center">
              <Sparkles className="w-24 h-24 text-secondary opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Purity */}
            <div className="bg-background rounded-lg p-8">
              <div className="flex justify-center mb-4">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Pure Ingredients</h3>
              <p className="text-muted-foreground text-center">
                We use only natural, sustainably-sourced ingredients. No harsh chemicals, parabens, or synthetic fragrances.
              </p>
            </div>

            {/* Sustainability */}
            <div className="bg-background rounded-lg p-8">
              <div className="flex justify-center mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Sustainable</h3>
              <p className="text-muted-foreground text-center">
                Eco-friendly packaging, ethical sourcing, and minimal waste. We care for the planet as much as your skin.
              </p>
            </div>

            {/* Transparency */}
            <div className="bg-background rounded-lg p-8">
              <div className="flex justify-center mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Transparency</h3>
              <p className="text-muted-foreground text-center">
                Know exactly what goes into every product. Full ingredient lists and detailed information always available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-center">Ingredient Excellence</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-2">Rose Water</h4>
              <p className="text-sm text-muted-foreground">Naturally hydrating and soothing, with antioxidant properties</p>
            </div>
            <div className="border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-2">Shea Butter</h4>
              <p className="text-sm text-muted-foreground">Rich in vitamins and fatty acids for deep nourishment</p>
            </div>
            <div className="border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-2">Hyaluronic Acid</h4>
              <p className="text-sm text-muted-foreground">Holds up to 1000x its weight in water for intense hydration</p>
            </div>
            <div className="border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-2">Vitamin C</h4>
              <p className="text-sm text-muted-foreground">Brightens and protects skin from environmental damage</p>
            </div>
            <div className="border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-2">Jojoba Oil</h4>
              <p className="text-sm text-muted-foreground">Lightweight and easily absorbed, balances skin moisture</p>
            </div>
            <div className="border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-2">Green Tea Extract</h4>
              <p className="text-sm text-muted-foreground">Powerful antioxidant that soothes and protects skin</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-secondary/10 to-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-light mb-6">Ready to Transform Your Skin?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our collection of luxury skincare products formulated to deliver visible results while respecting your skin's natural balance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="w-full sm:w-auto">
                Shop Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
