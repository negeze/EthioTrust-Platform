'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function BeneficiaryInitiatePage() {
  const [ngoList, setNgoList] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    goal_amount: '',
    category_id: '',
    ngo_id: '',
  })

  useEffect(() => {
    const fetchNGOs = async () => {
      try {
        setLoading(true)
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

        // ASYNC/AWAIT: Fetching verified NGOs for beneficiary selection
        const response = await fetch(`${apiUrl}/v1/ngos/verified`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) throw new Error('Failed to fetch NGOs')

        const data = await response.json()
        setNgoList(data.ngos || [])
      } catch (error) {
        console.error('[Beneficiary Initiate] Error fetching NGOs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNGOs()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSubmitting(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'
      const token = localStorage.getItem('auth_token')

      // ASYNC/AWAIT: Submitting campaign initiation request
      const response = await fetch(`${apiUrl}/v1/campaigns/initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to create campaign')

      const data = await response.json()
      alert(`Campaign created! ID: ${data.campaign_id}. Please upload evidence next.`)
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        goal_amount: '',
        category_id: '',
        ngo_id: '',
      })
    } catch (error) {
      console.error('[Beneficiary Initiate] Error:', error)
      alert('Failed to create campaign. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Initiate a Campaign</h1>
          <p className="text-slate-600 mb-8">
            Provide details about your campaign. An NGO will review and verify your application.
          </p>

          {loading ? (
            <p className="text-slate-600">Loading NGO list...</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Campaign Title */}
              <div>
                <Label htmlFor="title" className="text-slate-900 font-semibold mb-2 block">
                  Campaign Title
                </Label>
                <Input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="e.g., Emergency Medical Surgery"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="border-slate-300"
                />
              </div>

              {/* Campaign Description */}
              <div>
                <Label htmlFor="description" className="text-slate-900 font-semibold mb-2 block">
                  Campaign Description
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe your campaign, why you need help, and how funds will be used..."
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="border-slate-300"
                />
              </div>

              {/* Goal Amount */}
              <div>
                <Label htmlFor="goal_amount" className="text-slate-900 font-semibold mb-2 block">
                  Goal Amount (ETB)
                </Label>
                <Input
                  id="goal_amount"
                  name="goal_amount"
                  type="number"
                  placeholder="e.g., 50000"
                  value={formData.goal_amount}
                  onChange={handleInputChange}
                  required
                  className="border-slate-300"
                />
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category_id" className="text-slate-900 font-semibold mb-2 block">
                  Category
                </Label>
                <Select value={formData.category_id} onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, category_id: value }))
                }>
                  <SelectTrigger className="border-slate-300">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Medical</SelectItem>
                    <SelectItem value="2">Education</SelectItem>
                    <SelectItem value="3">Emergency Relief</SelectItem>
                    <SelectItem value="4">Legal Assistance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* NGO Selection */}
              <div>
                <Label htmlFor="ngo_id" className="text-slate-900 font-semibold mb-2 block">
                  Sponsoring NGO
                </Label>
                <Select value={formData.ngo_id} onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, ngo_id: value }))
                }>
                  <SelectTrigger className="border-slate-300">
                    <SelectValue placeholder="Select an NGO" />
                  </SelectTrigger>
                  <SelectContent>
                    {ngoList.map((ngo: any) => (
                      <SelectItem key={ngo.id} value={ngo.id.toString()}>
                        {ngo.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
              >
                {submitting ? 'Creating Campaign...' : 'Create Campaign'}
              </Button>
            </form>
          )}
        </Card>

        <Card className="mt-8 p-6 bg-blue-50">
          <h3 className="font-bold text-slate-900 mb-3">Next Steps</h3>
          <ol className="space-y-2 text-sm text-slate-700">
            <li>1. Fill in your campaign details above</li>
            <li>2. Select a verified NGO to sponsor your campaign</li>
            <li>3. Upload supporting documents (medical/legal evidence)</li>
            <li>4. The OCR system will automatically verify your documents</li>
            <li>5. NGO staff will review and approve your campaign</li>
            <li>6. Once approved, donors can start contributing!</li>
          </ol>
        </Card>
      </div>
    </div>
  )
}
