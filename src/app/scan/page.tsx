
"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { QrCode, Camera, Info, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Navbar } from '@/components/layout/Navbar'

export default function ScanPage() {
  const router = useRouter()
  const [batchId, setBatchId] = useState('')

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault()
    if (batchId) {
      router.push(`/trace/${batchId.toUpperCase()}`)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center">
        <Card className="w-full max-w-lg shadow-2xl border-none">
          <CardHeader className="text-center">
            <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <QrCode className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Scan QR Code</CardTitle>
            <CardDescription>Scan the QR label on your product packaging to view its journey.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="aspect-square bg-muted rounded-2xl flex flex-col items-center justify-center border-4 border-dashed border-muted-foreground/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white z-10 pointer-events-none">
                <Camera className="w-12 h-12" />
              </div>
              <Camera className="w-20 h-20 text-muted-foreground/30" />
              <p className="mt-4 text-sm font-medium text-muted-foreground">Accessing camera...</p>
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-primary/50 animate-bounce shadow-[0_0_15px_rgba(64,159,191,0.5)]" />
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or enter Batch ID manually</span>
              </div>
            </div>

            <form onSubmit={handleScan} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="e.g. BATCH-1234" 
                  className="pl-10 h-12 uppercase" 
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
                />
              </div>
              <Button type="submit" className="h-12 px-6">Track</Button>
            </form>
          </CardContent>
          <div className="p-4 bg-primary/5 rounded-b-lg flex gap-3 items-start">
            <Info className="w-5 h-5 text-primary shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              HarvestChain Pro QR codes are cryptographically signed. If the scan fails, ensure you are in a well-lit environment.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
