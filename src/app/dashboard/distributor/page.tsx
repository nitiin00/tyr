
"use client"

import { useBlockchainStore } from '@/lib/blockchain-store'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Truck, MapPin, Send } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function DistributorDashboard() {
  const { batches, updateBatch } = useBlockchainStore()
  const { toast } = useToast()

  const handleShip = (id: string) => {
    updateBatch(
      id,
      { currentStatus: 'In Transit' },
      {
        role: 'Distributor',
        action: 'Shipment Initiation',
        details: 'Loading complete. Shipment dispatched to regional retail hubs.',
        location: 'State Logistics Park'
      }
    )
    toast({
      title: "Shipment Dispatched",
      description: "Logistics update recorded on the blockchain.",
    })
  }

  const shippableBatches = batches.filter(b => b.currentStatus === 'Processed')

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Distributor Hub</h1>
        <p className="text-muted-foreground">Manage fleet and log shipment milestones across the state.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Batches Ready for Shipment</CardTitle>
          <CardDescription>Processed items waiting for distribution.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Current Hub</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Weight</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shippableBatches.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                    All processed batches have been dispatched.
                  </TableCell>
                </TableRow>
              ) : (
                shippableBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-medium">{batch.id}</TableCell>
                    <TableCell>Processing Center A</TableCell>
                    <TableCell>{batch.cropName}</TableCell>
                    <TableCell>{batch.quantityKg} kg</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" onClick={() => handleShip(batch.id)} className="gap-2">
                        <Send className="w-4 h-4" /> Dispatch
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
