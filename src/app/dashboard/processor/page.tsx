
"use client"

import { useBlockchainStore } from '@/lib/blockchain-store'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Factory, CheckCircle, Clock } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function ProcessorDashboard() {
  const { batches, updateBatch } = useBlockchainStore()
  const { toast } = useToast()

  const handleProcess = (id: string) => {
    updateBatch(
      id,
      { currentStatus: 'Processed', processingDetails: 'Washed, dried, and packed in nitrogen-sealed containers.' },
      {
        role: 'Processor',
        action: 'Batch Processing',
        details: 'Cleaning and Packaging complete at Central Processing Hub.',
        location: 'Odisha Processing Center'
      }
    )
    toast({
      title: "Batch Updated",
      description: "Processing details added to the blockchain ledger.",
    })
  }

  const processableBatches = batches.filter(b => b.currentStatus === 'Harvested')

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Processor Dashboard</h1>
        <p className="text-muted-foreground">Manage received batches and update processing milestones.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Clock className="text-primary w-8 h-8" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Processing</p>
                <p className="text-2xl font-bold">{processableBatches.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Incoming Harvest Batches</CardTitle>
          <CardDescription>Recent registrations waiting for processing validation.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Farmer Location</TableHead>
                <TableHead>Crop</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {processableBatches.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                    No pending batches for processing.
                  </TableCell>
                </TableRow>
              ) : (
                processableBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-medium">{batch.id}</TableCell>
                    <TableCell>{batch.farmLocation}</TableCell>
                    <TableCell>{batch.cropName}</TableCell>
                    <TableCell>{batch.quantityKg} kg</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-primary text-primary">
                        {batch.currentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" onClick={() => handleProcess(batch.id)} className="gap-2">
                        <CheckCircle className="w-4 h-4" /> Process Batch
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
