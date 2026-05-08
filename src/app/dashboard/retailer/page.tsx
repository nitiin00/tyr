
"use client"

import { useBlockchainStore } from '@/lib/blockchain-store'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Store, PackageCheck, ShoppingCart } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function RetailerDashboard() {
  const { batches, updateBatch } = useBlockchainStore()
  const { toast } = useToast()

  const handleReceive = (id: string) => {
    updateBatch(
      id,
      { currentStatus: 'In Stock' },
      {
        role: 'Retailer',
        action: 'Inventory Receipt',
        details: 'Shipment received at Local Outlet. Condition: Excellent.',
        location: 'City Retail Hub'
      }
    )
    toast({
      title: "Inventory Updated",
      description: "Last-mile receipt recorded successfully.",
    })
  }

  const incomingBatches = batches.filter(b => b.currentStatus === 'In Transit')
  const inStockBatches = batches.filter(b => b.currentStatus === 'In Stock')

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Retailer Outlet</h1>
        <p className="text-muted-foreground">Confirm incoming stock and manage local inventory.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PackageCheck className="text-primary" /> Incoming Shipments
            </CardTitle>
          </CardHeader>
          <CardContent>
            {incomingBatches.length === 0 ? (
              <p className="text-sm text-muted-foreground">No shipments currently in transit.</p>
            ) : (
              incomingBatches.map(batch => (
                <div key={batch.id} className="flex justify-between items-center p-4 border rounded-lg mb-4">
                  <div>
                    <p className="font-bold">{batch.id}</p>
                    <p className="text-sm text-muted-foreground">{batch.cropName} - {batch.quantityKg}kg</p>
                  </div>
                  <Button size="sm" onClick={() => handleReceive(batch.id)}>Receive</Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="text-primary" /> Active Inventory
            </CardTitle>
          </CardHeader>
          <CardContent>
            {inStockBatches.length === 0 ? (
              <p className="text-sm text-muted-foreground">Inventory is currently empty.</p>
            ) : (
              inStockBatches.map(batch => (
                <div key={batch.id} className="flex justify-between items-center p-4 border rounded-lg mb-4 bg-muted/30">
                  <div>
                    <p className="font-bold">{batch.id}</p>
                    <p className="text-sm text-muted-foreground">{batch.cropName}</p>
                  </div>
                  <Badge variant="outline">On Shelves</Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
