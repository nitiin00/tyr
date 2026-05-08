
"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, Leaf, QrCode, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  
  if (pathname === '/login' || pathname === '/') return null

  return (
    <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Leaf className="text-primary w-6 h-6" />
          </div>
          <span className="font-headline text-xl font-bold text-primary tracking-tight">HarvestChain<span className="text-accent">Pro</span></span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/scan">
            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2">
              <QrCode className="w-4 h-4" />
              Scan QR
            </Button>
          </Link>
          <div className="h-6 w-px bg-border mx-2" />
          <Link href="/login">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
