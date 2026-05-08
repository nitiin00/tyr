
"use client"

import { useState } from 'react'
import { useBlockchainStore } from '@/lib/blockchain-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Plus, Tractor, QrCode, Search, Leaf } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import Link from 'next/link'

export default function FarmerDashboard() {
  const { batches, addBatch } = useBlockchainStore()
  const { toast } = useToast()
  const [isAdding, setIsAdding] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    addBatch({
      cropName: formData.get('cropName') as string,
      quantityKg: Number(formData.get('quantityKg')),
      farmLocation: formData.get('farmLocation') as string,
      harvestDate: formData.get('harvestDate') as string,
      qualityGrade: formData.get('qualityGrade') as string,
    })

    toast({
      title: "Batch Created",
      description: "Batch has been registered on the blockchain.",
    })
    setIsAdding(false)
  }

  const farmerBatches = batches // In real app, filter by user ID

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-bold">Farmer Dashboard</h1>
          <p className="text-muted-foreground">Manage your harvests and generate batch QR codes.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="gap-2 h-12">
          <Plus className="w-4 h-4" /> Register New Harvest
        </Button>
      </div>

      {isAdding && (
        <Card className="border-primary/20 shadow-lg animate-in fade-in slide-in-from-top-4 duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="text-primary" /> New Harvest Batch Details
            </CardTitle>
            <CardDescription>Provide accurate details to ensure traceability.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="cropName">Crop Name</Label>
                <Input id="cropName" name="cropName" placeholder="e.g. Basmati Rice" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantityKg">Quantity (kg)</Label>
                <Input id="quantityKg" name="quantityKg" type="number" placeholder="500" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="farmLocation">Farm Location (GPS/Area)</Label>
                <Input id="farmLocation" name="farmLocation" placeholder="Sambalpur, Odisha" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="harvestDate">Harvest Date</Label>
                <Input id="harvestDate" name="harvestDate" type="date" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="qualityGrade">Initial Quality Grade</Label>
                <Input id="qualityGrade" name="qualityGrade" placeholder="Grade A+" required />
              </div>
              <div className="md:col-span-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button type="submit">Complete Registration</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>My Harvested Batches</CardTitle>
          <CardDescription>Recent registrations synced with the blockchain ledger.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Crop</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {farmerBatches.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                    No batches found. Register your first harvest.
                  </TableCell>
                </TableRow>
              ) : (
                farmerBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-medium">{batch.id}</TableCell>
                    <TableCell>{batch.cropName}</TableCell>
                    <TableCell>{batch.quantityKg} kg</TableCell>
                    <TableCell>{new Date(batch.harvestDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                        {batch.currentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right flex justify-end gap-2">
                      <Link href={`/trace/${batch.id}`}>
                        <Button variant="ghost" size="icon" title="View Traceability">
                          <Search className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button variant="outline" size="icon" title="View QR">
                        <QrCode className="w-4 h-4" />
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
