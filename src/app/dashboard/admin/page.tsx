
"use client"

import { useState } from 'react'
import { useBlockchainStore, Batch } from '@/lib/blockchain-store'
import { adminCertificationAssistant } from '@/ai/flows/admin-certification-assistant'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ShieldCheck, Search, Sparkles, AlertCircle, CheckCircle2, XCircle } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { useToast } from '@/hooks/use-toast'

export default function AdminDashboard() {
  const { batches, updateBatch } = useBlockchainStore()
  const { toast } = useToast()
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [evaluationResult, setEvaluationResult] = useState<{recommendation: 'approve' | 'reject', insights: string, rationale: string} | null>(null)

  const handleEvaluate = async (batch: Batch) => {
    setIsEvaluating(true)
    setEvaluationResult(null)
    setSelectedBatch(batch)
    
    try {
      const result = await adminCertificationAssistant({
        harvestDetails: {
          cropName: batch.cropName,
          quantityKg: batch.quantityKg,
          farmLocation: batch.farmLocation,
          harvestDate: batch.harvestDate,
          qualityGrade: batch.qualityGrade,
        },
        processingRecords: batch.processingDetails || "Standard cleaning and sorting pending.",
        agriculturalStandards: "Standard OSAMB Grade A-C requirements. Must be free of pesticides, harvested within season, and stored at <15C."
      })
      setEvaluationResult(result)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Analysis Failed",
        description: "Could not complete the certification check.",
      })
    } finally {
      setIsEvaluating(false)
    }
  }

  const handleFinalDecision = (recommendation: 'approve' | 'reject') => {
    if (!selectedBatch) return
    
    updateBatch(
      selectedBatch.id,
      { 
        certificationStatus: recommendation === 'approve' ? 'Approved' : 'Rejected',
        certificationInsights: evaluationResult?.insights 
      },
      {
        role: 'Admin',
        action: recommendation === 'approve' ? 'Certification Approved' : 'Certification Rejected',
        details: `OSAMB Certification evaluation completed by AI-Assistant and verified by Officer. Result: ${recommendation.toUpperCase()}`,
      }
    )

    toast({
      title: recommendation === 'approve' ? "Batch Certified" : "Batch Rejected",
      description: `Certification decision for ${selectedBatch.id} recorded on blockchain.`,
    })
    setSelectedBatch(null)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Admin Quality Oversight</h1>
        <p className="text-muted-foreground">Verify batches, approve certifications, and monitor global supply chain integrity.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Global Transaction Monitoring</CardTitle>
          <CardDescription>All batches currently registered in the blockchain ecosystem.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Certification</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {batches.map((batch) => (
                <TableRow key={batch.id}>
                  <TableCell className="font-medium">{batch.id}</TableCell>
                  <TableCell>{batch.cropName}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{batch.currentStatus}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        batch.certificationStatus === 'Approved' ? 'border-green-500 text-green-500' : 
                        batch.certificationStatus === 'Rejected' ? 'border-red-500 text-red-500' : 'border-amber-500 text-amber-500'
                      }
                    >
                      {batch.certificationStatus || 'Pending'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" className="gap-2" onClick={() => handleEvaluate(batch)}>
                      <Sparkles className="w-4 h-4" /> Evaluate
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!selectedBatch} onOpenChange={(open) => !open && setSelectedBatch(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShieldCheck className="text-primary" /> Certification Review: {selectedBatch?.id}
            </DialogTitle>
            <DialogDescription>
              Using GenAI to evaluate batch compliance against official agricultural standards.
            </DialogDescription>
          </DialogHeader>

          {isEvaluating ? (
            <div className="py-12 flex flex-col items-center justify-center gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="text-muted-foreground font-medium">AI is analyzing harvest and processing data...</p>
            </div>
          ) : evaluationResult ? (
            <div className="space-y-6">
              <div className={`p-4 rounded-lg flex items-start gap-4 ${evaluationResult.recommendation === 'approve' ? 'bg-green-50' : 'bg-red-50'}`}>
                {evaluationResult.recommendation === 'approve' ? 
                  <CheckCircle2 className="text-green-600 w-6 h-6 mt-1" /> : 
                  <XCircle className="text-red-600 w-6 h-6 mt-1" />
                }
                <div>
                  <h4 className="font-bold text-lg capitalize">{evaluationResult.recommendation} Recommendation</h4>
                  <p className="text-sm opacity-90">{evaluationResult.rationale}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h5 className="font-headline font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" /> AI Insights
                </h5>
                <p className="text-sm leading-relaxed p-4 bg-muted rounded-md italic">
                  "{evaluationResult.insights}"
                </p>
              </div>
            </div>
          ) : null}

          <DialogFooter className="gap-2">
            <Button variant="ghost" onClick={() => setSelectedBatch(null)}>Cancel</Button>
            {evaluationResult && (
              <div className="flex gap-2">
                <Button variant="destructive" onClick={() => handleFinalDecision('reject')}>Reject Certification</Button>
                <Button onClick={() => handleFinalDecision('approve')}>Approve & Certify</Button>
              </div>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
