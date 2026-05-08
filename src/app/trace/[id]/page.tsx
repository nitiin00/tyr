
"use client"

import { useParams } from 'next/navigation'
import { useBlockchainStore } from '@/lib/blockchain-store'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, MapPin, Calendar, ShoppingBag, Truck, Factory, Tractor, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function TraceabilityPage() {
  const { id } = useParams()
  const { getBatch } = useBlockchainStore()
  
  const batch = getBatch(id as string)

  if (!batch) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-4xl font-headline font-bold">Batch Not Found</h1>
        <p className="text-muted-foreground">The QR code scanned does not exist in our blockchain ledger.</p>
        <Link href="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    )
  }

  const getIcon = (role: string) => {
    switch (role) {
      case 'Farmer': return <Tractor className="w-5 h-5" />
      case 'Processor': return <Factory className="w-5 h-5" />
      case 'Distributor': return <Truck className="w-5 h-5" />
      case 'Retailer': return <ShoppingBag className="w-5 h-5" />
      case 'Admin': return <ShieldCheck className="w-5 h-5" />
      default: return <CheckCircle2 className="w-5 h-5" />
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
      <div className="text-center space-y-2">
        <Badge className="bg-primary/20 text-primary border-none text-sm mb-4">
          Verified by HarvestChain Pro
        </Badge>
        <h1 className="font-headline text-4xl font-bold tracking-tight">Product Journey: {batch.cropName}</h1>
        <p className="text-muted-foreground">Batch ID: <span className="font-mono">{batch.id}</span></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <Calendar className="w-8 h-8 mx-auto text-primary mb-2" />
            <p className="text-sm font-medium text-muted-foreground">Harvested On</p>
            <p className="font-bold">{new Date(batch.harvestDate).toLocaleDateString()}</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <MapPin className="w-8 h-8 mx-auto text-primary mb-2" />
            <p className="text-sm font-medium text-muted-foreground">Origin</p>
            <p className="font-bold">{batch.farmLocation}</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <ShieldCheck className="w-8 h-8 mx-auto text-primary mb-2" />
            <p className="text-sm font-medium text-muted-foreground">Certification</p>
            <p className="font-bold text-accent">{batch.certificationStatus || 'Verified'}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline">Immutable Blockchain History</CardTitle>
          <CardDescription>Real-time ledger entries from field to fork.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {batch.history.map((entry, index) => (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="text-primary">
                    {getIcon(entry.role)}
                  </div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border bg-white shadow-sm transition-all hover:shadow-md">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-foreground">{entry.action}</div>
                    <time className="font-headline font-medium text-primary text-sm">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </time>
                  </div>
                  <div className="text-muted-foreground text-sm mb-2 font-body">{entry.details}</div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-muted-foreground/60 tracking-wider">
                      <MapPin className="w-3 h-3" /> {entry.location || 'Global Hub'}
                    </div>
                    <div className="font-mono text-[10px] text-muted-foreground/40 truncate" title={entry.txHash}>
                      TX: {entry.txHash}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
