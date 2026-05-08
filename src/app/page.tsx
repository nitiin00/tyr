
"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShieldCheck, ArrowRight, BarChart3, Search, QrCode, Tractor, Truck, Store, UserCheck } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-white/50 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-primary w-8 h-8" />
            <span className="font-headline text-2xl font-bold text-primary">HarvestChain Pro</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/login">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        <section className="py-20 bg-gradient-to-b from-white to-background">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <ShieldCheck className="w-4 h-4" />
              Powered by Simulated Hyperledger Fabric
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Blockchain-Powered <br />
              <span className="text-primary">Supply Chain Transparency</span>
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-10 font-body">
              Bridging the gap between farmers and consumers with immutable ledgers and real-time traceability.
            </p>
            <div className="flex flex-col sm:row items-center justify-center gap-4">
              <Link href="/login">
                <Button size="lg" className="h-14 px-8 text-lg gap-2">
                  Launch Platform <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/scan">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg gap-2">
                  <QrCode className="w-5 h-5" /> Consumer Scan
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-headline text-3xl font-bold mb-4">Integrated Role Ecosystem</h2>
              <p className="text-muted-foreground">Every stakeholder has a seat at the transparency table.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Tractor, title: 'Farmers', desc: 'Register harvests and generate secure QR labels for batches.' },
                { icon: ShieldCheck, title: 'Processors', desc: 'Log quality checks, washing, and packaging details.' },
                { icon: Truck, title: 'Distributors', desc: 'Immutable location logging and shipment tracking.' },
                { icon: Store, title: 'Retailers', desc: 'Stock management and last-mile delivery verification.' },
                { icon: Search, title: 'Consumers', desc: 'Instantly scan and verify the entire journey of your food.' },
                { icon: UserCheck, title: 'Admins', desc: 'OSAMB Officers oversee quality and AI-powered certifications.' },
              ].map((role, i) => (
                <Card key={i} className="border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                  <CardContent className="pt-8">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                      <role.icon className="text-primary w-6 h-6" />
                    </div>
                    <h3 className="font-headline text-xl font-bold mb-2">{role.title}</h3>
                    <p className="text-muted-foreground font-body leading-relaxed">{role.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-primary w-6 h-6" />
            <span className="font-headline text-xl font-bold">HarvestChain Pro</span>
          </div>
          <div className="text-muted-foreground text-sm font-body">
            © 2025 SIH-25045 Prototype. Built for Supply Chain Transparency.
          </div>
        </div>
      </footer>
    </div>
  )
}
