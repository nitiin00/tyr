
"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = 'Farmer' | 'Processor' | 'Distributor' | 'Retailer' | 'Consumer' | 'Admin'

export interface BlockchainHistoryEntry {
  id: string
  role: UserRole
  action: string
  details: string
  timestamp: string
  location?: string
  txHash: string
}

export interface Batch {
  id: string
  cropName: string
  quantityKg: number
  farmLocation: string
  harvestDate: string
  qualityGrade: string
  currentStatus: 'Harvested' | 'Processed' | 'In Transit' | 'In Stock' | 'Delivered'
  history: BlockchainHistoryEntry[]
  qrCodeUrl: string
  processingDetails?: string
  certificationStatus?: 'Pending' | 'Approved' | 'Rejected'
  certificationInsights?: string
}

interface BlockchainStore {
  batches: Batch[]
  addBatch: (batch: Omit<Batch, 'id' | 'history' | 'qrCodeUrl' | 'currentStatus' | 'certificationStatus'>) => void
  updateBatch: (id: string, updates: Partial<Batch>, historyEntry: Omit<BlockchainHistoryEntry, 'id' | 'timestamp' | 'txHash'>) => void
  getBatch: (id: string) => Batch | undefined
}

const generateTxHash = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)

export const useBlockchainStore = create<BlockchainStore>()(
  persist(
    (set, get) => ({
      batches: [],
      addBatch: (data) => {
        const id = `BATCH-${Math.floor(1000 + Math.random() * 9000)}`
        const timestamp = new Date().toISOString()
        const txHash = generateTxHash()
        
        const newBatch: Batch = {
          ...data,
          id,
          currentStatus: 'Harvested',
          certificationStatus: 'Pending',
          qrCodeUrl: `/trace/${id}`,
          history: [{
            id: '1',
            role: 'Farmer',
            action: 'Harvest Registration',
            details: `Initial harvest of ${data.quantityKg}kg recorded at ${data.farmLocation}`,
            location: data.farmLocation,
            timestamp,
            txHash
          }]
        }
        set((state) => ({ batches: [newBatch, ...state.batches] }))
      },
      updateBatch: (id, updates, historyEntry) => {
        set((state) => ({
          batches: state.batches.map((batch) => {
            if (batch.id === id) {
              const newHistoryEntry: BlockchainHistoryEntry = {
                ...historyEntry,
                id: (batch.history.length + 1).toString(),
                timestamp: new Date().toISOString(),
                txHash: generateTxHash()
              }
              return {
                ...batch,
                ...updates,
                history: [...batch.history, newHistoryEntry]
              }
            }
            return batch
          })
        }))
      },
      getBatch: (id) => get().batches.find(b => b.id === id)
    }),
    {
      name: 'harvest-chain-ledger'
    }
  )
)
