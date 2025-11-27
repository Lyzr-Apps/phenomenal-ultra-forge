'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Lightbulb, Code, Copy, Check, Loader2, AlertCircle, TrendingUp, Target, Zap, Plus, X } from 'lucide-react'

interface IdeaInput {
  productName: string
  description: string
  targetMarket: string
  keyFeatures: string
  desiredPositioning: string
}

interface Competitor {
  name: string
  url: string
  pricingTiers: string
  features: string
  strengths: string
  weaknesses: string
}

interface ResearchData {
  competitors: Competitor[]
  marketAnalysis: {
    pricingPatterns: string
    gaps: string
    opportunities: string
  }
}

interface Strategy {
  positioningStatement: string
  positioningAngles: string[]
  pricingStrategy: {
    recommendedPrice: string
    tieringStrategy: string
  }
  keyDifferentiators: string[]
  confidence: number
}

interface LandingPageData {
  html: string
  css: string
  javascript: string
  pageStructure: string
  features: string[]
}

function InputForm({
  idea,
  setIdea,
  onGenerate,
  isLoading,
  error
}: {
  idea: IdeaInput
  setIdea: (idea: IdeaInput) => void
  onGenerate: () => void
  isLoading: boolean
  error: string | null
}) {
  const handleAddFeature = (newFeature: string) => {
    if (!newFeature.trim()) return
    const features = idea.keyFeatures ? idea.keyFeatures.split('\n') : []
    if (!features.includes(newFeature)) {
      features.push(newFeature)
      setIdea({ ...idea, keyFeatures: features.join('\n') })
    }
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="productName" className="text-gray-700 font-medium">Product/Idea Name</Label>
          <Input
            id="productName"
            placeholder="e.g., AI Project Manager"
            value={idea.productName}
            onChange={(e) => setIdea({ ...idea, productName: e.target.value })}
            className="bg-white text-gray-900 border-gray-300"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="targetMarket" className="text-gray-700 font-medium">Target Market</Label>
          <Input
            id="targetMarket"
            placeholder="e.g., B2B SaaS for remote teams"
            value={idea.targetMarket}
            onChange={(e) => setIdea({ ...idea, targetMarket: e.target.value })}
            className="bg-white text-gray-900 border-gray-300"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-gray-700 font-medium">One-Line Description</Label>
        <Textarea
          id="description"
          placeholder="Describe your product idea in one compelling sentence..."
          value={idea.description}
          onChange={(e) => setIdea({ ...idea, description: e.target.value })}
          className="bg-white text-gray-900 border-gray-300 min-h-[80px]"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="keyFeatures" className="text-gray-700 font-medium">Key Features (3-5 core features)</Label>
        <Textarea
          id="keyFeatures"
          placeholder="List your key features, one per line"
          value={idea.keyFeatures}
          onChange={(e) => setIdea({ ...idea, keyFeatures: e.target.value })}
          className="bg-white text-gray-900 border-gray-300 min-h-[100px]"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="desiredPositioning" className="text-gray-700 font-medium">Desired Positioning (Optional)</Label>
        <Input
          id="desiredPositioning"
          placeholder="Any specific positioning angle? (e.g., 'Budget-friendly alternative')"
          value={idea.desiredPositioning}
          onChange={(e) => setIdea({ ...idea, desiredPositioning: e.target.value })}
          className="bg-white text-gray-900 border-gray-300"
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button
        onClick={onGenerate}
        disabled={!idea.productName || !idea.description || isLoading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-2 rounded-lg"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Analyzing Market & Generating Assets...
          </>
        ) : (
          <>
            <TrendingUp className="mr-2 h-4 w-4" />
            Generate Market Analysis & Landing Page
          </>
        )}
      </Button>
    </div>
  )
}

function CompetitorAnalysis({ data }: { data: ResearchData | null }) {
  if (!data || !data.competitors || data.competitors.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">
        <Search className="h-8 w-8 mx-auto mb-2 text-gray-400" />
        <p>Competitor analysis will appear here after research completes</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-blue-600" />
        Competitor Analysis
      </h3>

      <div className="overflow-x-auto border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold text-gray-700">Company</TableHead>
              <TableHead className="font-semibold text-gray-700">Pricing</TableHead>
              <TableHead className="font-semibold text-gray-700">Key Features</TableHead>
              <TableHead className="font-semibold text-gray-700">Strengths</TableHead>
              <TableHead className="font-semibold text-gray-700">Weaknesses</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.competitors.map((competitor, index) => (
              <TableRow key={index} className="hover:bg-gray-50">
                <TableCell className="font-medium text-gray-900">{competitor.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-green-100 text-green-800 whitespace-nowrap">
                    {competitor.pricingTiers}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-gray-700 max-w-xs">{competitor.features}</TableCell>
                <TableCell className="text-sm text-gray-700 max-w-xs">
                  <span className="text-green-700 font-medium">{competitor.strengths}</span>
                </TableCell>
                <TableCell className="text-sm text-gray-700 max-w-xs">
                  <span className="text-orange-700">{competitor.weaknesses}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {data.marketAnalysis && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-4">
              <p className="text-xs font-semibold text-blue-700 mb-1">Pricing Patterns</p>
              <p className="text-sm text-gray-800">{data.marketAnalysis.pricingPatterns}</p>
            </CardContent>
          </Card>
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="pt-4">
              <p className="text-xs font-semibold text-purple-700 mb-1">Market Gaps</p>
              <p className="text-sm text-gray-800">{data.marketAnalysis.gaps}</p>
            </CardContent>
          </Card>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-4">
              <p className="text-xs font-semibold text-green-700 mb-1">Opportunities</p>
              <p className="text-sm text-gray-800">{data.marketAnalysis.opportunities}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

function StrategyPanel({
  strategy,
  isLoading,
  error
}: {
  strategy: Strategy | null
  isLoading: boolean
  error: string | null
}) {
  if (!strategy && !isLoading) {
    return (
      <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">
        <Lightbulb className="h-8 w-8 mx-auto mb-2 text-gray-400" />
        <p>Strategic positioning will appear here</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-5 w-5 animate-spin text-blue-600 mr-2" />
        <span className="text-gray-600">Generating strategy...</span>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-yellow-500" />
        Strategic Positioning
      </h3>

      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="pt-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">Positioning Statement</p>
          <p className="text-base font-medium text-gray-900 italic">"{strategy?.positioningStatement}"</p>
        </CardContent>
      </Card>

      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">Positioning Angles</p>
        <div className="flex flex-wrap gap-2">
          {strategy?.positioningAngles?.map((angle, index) => (
            <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800 px-3 py-1">
              {angle}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-4">
            <p className="text-sm font-semibold text-green-700 mb-2">Recommended Price</p>
            <p className="text-lg font-bold text-gray-900">{strategy?.pricingStrategy.recommendedPrice}</p>
            <p className="text-xs text-gray-600 mt-1">{strategy?.pricingStrategy.tieringStrategy}</p>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-4">
            <p className="text-sm font-semibold text-orange-700 mb-2">Strategy Confidence</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${strategy?.confidence || 0}%` }}></div>
              </div>
              <span className="text-lg font-bold text-gray-900">{strategy?.confidence}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">Key Differentiators</p>
        <ul className="space-y-2">
          {strategy?.keyDifferentiators?.map((diff, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-800">
              <Zap className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5" />
              <span>{diff}</span>
            </li>
          ))}
        </ul>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}

function CodePreview({ code, isLoading, error }: { code: string; isLoading: boolean; error: string | null }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (code) {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!code && !isLoading) {
    return (
      <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">
        <Code className="h-8 w-8 mx-auto mb-2 text-gray-400" />
        <p>Generated code will appear here</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-5 w-5 animate-spin text-blue-600 mr-2" />
        <span className="text-gray-600">Generating landing page code...</span>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Code className="h-5 w-5 text-purple-600" />
          Production-Ready Code
        </h3>
        <Button
          onClick={handleCopy}
          size="sm"
          variant="outline"
          disabled={!code}
          className="gap-2"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-green-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Code
            </>
          )}
        </Button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <ScrollArea className="h-[400px] border rounded-lg bg-gray-900">
        <pre className="p-4 text-xs font-mono text-gray-100 whitespace-pre-wrap break-words min-h-full">
          <code>{code || '// Code will appear here...'}</code>
        </pre>
      </ScrollArea>
    </div>
  )
}

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState<'input' | 'results'>('input')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [idea, setIdea] = useState<IdeaInput>({
    productName: '',
    description: '',
    targetMarket: '',
    keyFeatures: '',
    desiredPositioning: ''
  })

  const [researchData, setResearchData] = useState<ResearchData | null>(null)
  const [strategy, setStrategy] = useState<Strategy | null>(null)
  const [landingPageCode, setLandingPageCode] = useState('')
  const [strategyError, setStrategyError] = useState<string | null>(null)
  const [codeError, setCodeError] = useState<string | null>(null)

  async function handleGenerateMarketAnalysis() {
    if (!idea.productName || !idea.description) {
      setError('Please fill in Product Name and Description')
      return
    }

    setIsLoading(true)
    setError(null)
    setStrategyError(null)
    setCodeError(null)

    try {
      const requestPayload = {
        message: JSON.stringify({
          productIdea: {
            productName: idea.productName,
            description: idea.description,
            targetMarket: idea.targetMarket,
            keyFeatures: idea.keyFeatures.split('\n').filter(f => f.trim()),
            desiredPositioning: idea.desiredPositioning
          }
        }),
        agent_id: '69277637e758b644132e5294'
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload)
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Market analysis failed')
      }

      let marketAnalysis = null
      if (typeof data.response === 'object') {
        marketAnalysis = data.response
      } else if (typeof data.response === 'string') {
        try {
          marketAnalysis = JSON.parse(data.response)
        } catch (e) {
          console.warn('Failed to parse response as JSON, using as string')
          marketAnalysis = { competitors: [] }
        }
      }

      if (marketAnalysis?.market_analysis && Array.isArray(marketAnalysis.market_analysis)) {
        const competitors = marketAnalysis.market_analysis.map((comp: any) => ({
          name: comp.name || 'Unknown',
          url: comp.url || '#',
          pricingTiers: comp.pricing_tiers || 'N/A',
          features: comp.key_features || 'N/A',
          strengths: comp.strengths || 'N/A',
          weaknesses: comp.weaknesses || 'N/A'
        }))

        setResearchData({
          competitors,
          marketAnalysis: {
            pricingPatterns: marketAnalysis.pricing_patterns || 'Analysis pending',
            gaps: marketAnalysis.market_gaps || 'Analysis pending',
            opportunities: marketAnalysis.opportunities || 'Analysis pending'
          }
        })
      }

      await generateStrategy(marketAnalysis)
      await generateLandingPageCode(marketAnalysis)

      setCurrentScreen('results')
    } catch (err) {
      console.error('Analysis error:', err)
      setError(err instanceof Error ? err.message : 'Failed to generate market analysis')
    } finally {
      setIsLoading(false)
    }
  }

  async function generateStrategy(marketAnalysis: any) {
    setStrategyError(null)
    try {
      const requestPayload = {
        message: JSON.stringify({
          productIdea: {
            productName: idea.productName,
            description: idea.description,
            targetMarket: idea.targetMarket,
            keyFeatures: idea.keyFeatures.split('\n').filter(f => f.trim()),
            desiredPositioning: idea.desiredPositioning
          },
          competitiveIntelligence: marketAnalysis
        }),
        agent_id: '69277673cebc7452a28fa75e'
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload)
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Strategy generation failed')
      }

      let strategyData = null
      if (typeof data.response === 'object') {
        strategyData = data.response
      } else if (typeof data.response === 'string') {
        try {
          strategyData = JSON.parse(data.response)
        } catch (e) {
          console.warn('Failed to parse strategy response')
          strategyData = {}
        }
      }

      setStrategy({
        positioningStatement: strategyData.positioning_statement || 'Your unique value proposition',
        positioningAngles: strategyData.positioning_angles || [],
        pricingStrategy: {
          recommendedPrice: strategyData.pricing_strategy?.recommended_price || '$29/month',
          tieringStrategy: strategyData.pricing_strategy?.tiering_strategy || 'Standard tiering'
        },
        keyDifferentiators: strategyData.key_differentiators || [],
        confidence: strategyData.confidence || 75
      })
    } catch (err) {
      console.error('Strategy error:', err)
      setStrategyError(err instanceof Error ? err.message : 'Failed to generate strategy')
    }
  }

  async function generateLandingPageCode(marketAnalysis: any) {
    setCodeError(null)
    try {
      const requestPayload = {
        message: JSON.stringify({
          productInfo: {
            productName: idea.productName,
            description: idea.description,
            targetMarket: idea.targetMarket,
            keyFeatures: idea.keyFeatures.split('\n').filter(f => f.trim())
          },
          strategy: strategy || {}
        }),
        agent_id: '692776fbcebc7452a28fa75f'
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload)
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Code generation failed')
      }

      let codeData = null
      if (typeof data.response === 'object') {
        codeData = data.response
      } else if (typeof data.response === 'string') {
        try {
          codeData = JSON.parse(data.response)
        } catch (e) {
          console.warn('Failed to parse code response')
          codeData = {}
        }
      }

      if (codeData?.html) {
        setLandingPageCode(codeData.html)
      } else if (typeof codeData === 'string') {
        setLandingPageCode(codeData)
      }
    } catch (err) {
      console.error('Code generation error:', err)
      setCodeError(err instanceof Error ? err.message : 'Failed to generate landing page code')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Company-in-a-Box
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Market Intelligence + Strategy + Landing Page in Minutes
              </p>
            </div>
            {currentScreen === 'results' && (
              <Button
                onClick={() => setCurrentScreen('input')}
                variant="outline"
                className="gap-2"
              >
                <Plus className="h-4 w-4" />
                New Analysis
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {currentScreen === 'input' ? (
          <div className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Market Analysis & Landing Page Generator</CardTitle>
                <CardDescription className="text-gray-600">
                  Enter your product details to automatically analyze competitors, develop positioning strategy, and generate production-ready landing page code
                </CardDescription>
              </CardHeader>
              <CardContent>
                <InputForm
                  idea={idea}
                  setIdea={setIdea}
                  onGenerate={handleGenerateMarketAnalysis}
                  isLoading={isLoading}
                  error={error}
                />
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-900">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    Competitive Intelligence Report
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CompetitorAnalysis data={researchData} />
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle className="text-gray-900">Strategic Positioning</CardTitle>
                </CardHeader>
                <CardContent>
                  <StrategyPanel
                    strategy={strategy}
                    isLoading={false}
                    error={strategyError}
                  />
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle className="text-gray-900">Landing Page Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodePreview
                    code={landingPageCode}
                    isLoading={false}
                    error={codeError}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          Powered by Lyzr AI Agents • Competitive Intelligence & Market Positioning Platform
        </div>
      </footer>
    </div>
  )
}
