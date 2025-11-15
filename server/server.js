import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Mock data
const mockTransactions = [
  {
    id: 1,
    type: 'income',
    title: 'Payment from Client',
    description: 'Web Development Project',
    amount: 5400.00,
    date: new Date().toISOString(),
    status: 'completed',
    icon: '💼'
  },
  {
    id: 2,
    type: 'expense',
    title: 'Subscription Payment',
    description: 'Adobe Creative Cloud',
    amount: 52.99,
    date: new Date(Date.now() - 86400000).toISOString(),
    status: 'completed',
    icon: '🎨'
  },
  {
    id: 3,
    type: 'income',
    title: 'Freelance Payment',
    description: 'Logo Design Project',
    amount: 1200.00,
    date: new Date(Date.now() - 172800000).toISOString(),
    status: 'completed',
    icon: '✨'
  },
  {
    id: 4,
    type: 'expense',
    title: 'Grocery Shopping',
    description: 'Whole Foods Market',
    amount: 234.50,
    date: new Date(Date.now() - 259200000).toISOString(),
    status: 'completed',
    icon: '🛒'
  },
  {
    id: 5,
    type: 'income',
    title: 'Consultation Fee',
    description: 'Business Strategy Session',
    amount: 800.00,
    date: new Date(Date.now() - 345600000).toISOString(),
    status: 'pending',
    icon: '📊'
  },
  {
    id: 6,
    type: 'expense',
    title: 'Utility Bill',
    description: 'Electricity & Water',
    amount: 156.30,
    date: new Date(Date.now() - 432000000).toISOString(),
    status: 'completed',
    icon: '⚡'
  },
]

const mockCards = [
  {
    id: 1,
    type: 'Visa',
    number: '4532',
    expiry: '12/25',
    name: 'John Doe',
    primary: true
  },
  {
    id: 2,
    type: 'Mastercard',
    number: '7890',
    expiry: '08/26',
    name: 'John Doe',
    primary: false
  },
]

// Calculate balance data
const calculateBalance = () => {
  const income = mockTransactions
    .filter(t => t.type === 'income' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const expenses = mockTransactions
    .filter(t => t.type === 'expense' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalBalance = income - expenses
  const savings = totalBalance * 0.54 // 54% savings rate
  
  return {
    totalBalance,
    income,
    expenses,
    savings,
    incomeChange: 8.2,
    expensesChange: -3.1,
    savingsChange: 15.3,
    balanceChange: 12.5
  }
}

// API Routes

// Get dashboard overview
app.get('/api/dashboard/overview', (req, res) => {
  const balance = calculateBalance()
  const stats = {
    totalRevenue: 245231,
    activeCards: 12,
    customers: 1423,
    growthRate: 24.5,
    revenueChange: 12.5,
    cardsChange: 2,
    customersChange: 8.1,
    growthChange: 4.2
  }
  
  res.json({ balance, stats })
})

// Get transactions
app.get('/api/transactions', (req, res) => {
  const limit = parseInt(req.query.limit) || 10
  const transactions = mockTransactions
    .map(t => ({
      ...t,
      amount: t.type === 'income' ? `+$${t.amount.toFixed(2)}` : `-$${t.amount.toFixed(2)}`,
      date: formatDate(t.date)
    }))
    .slice(0, limit)
  
  res.json({ transactions })
})

// Get payment methods
app.get('/api/payment-methods', (req, res) => {
  const cards = mockCards.map(card => ({
    ...card,
    number: `**** ${card.number}`
  }))
  
  res.json({ cards })
})

// Add new transaction
app.post('/api/transactions', (req, res) => {
  const { type, title, description, amount, icon } = req.body
  
  const newTransaction = {
    id: mockTransactions.length + 1,
    type,
    title,
    description,
    amount: parseFloat(amount),
    date: new Date().toISOString(),
    status: 'completed',
    icon: icon || '💰'
  }
  
  mockTransactions.unshift(newTransaction)
  
  res.json({ 
    transaction: {
      ...newTransaction,
      amount: type === 'income' ? `+$${newTransaction.amount.toFixed(2)}` : `-$${newTransaction.amount.toFixed(2)}`,
      date: formatDate(newTransaction.date)
    }
  })
})

// Add new payment method
app.post('/api/payment-methods', (req, res) => {
  const { type, number, expiry, name } = req.body
  
  const newCard = {
    id: mockCards.length + 1,
    type,
    number: number.slice(-4),
    expiry,
    name,
    primary: false
  }
  
  mockCards.push(newCard)
  
  res.json({ 
    card: {
      ...newCard,
      number: `**** ${newCard.number}`
    }
  })
})

// Helper function to format date
function formatDate(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now - date)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) {
    return 'Today, ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  } else if (diffDays === 2) {
    return 'Yesterday, ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  } else if (diffDays <= 7) {
    return `${diffDays - 1} days ago`
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
}

// Custom APIs storage (in production, use a database)
let customAPIs = []

// Custom API Routes
app.get('/api/custom-apis', (req, res) => {
  res.json({ apis: customAPIs })
})

app.post('/api/custom-apis', (req, res) => {
  const { name, baseUrl, method, endpoint, description, headers, active } = req.body
  
  const newAPI = {
    id: customAPIs.length + 1,
    name,
    baseUrl,
    method: method || 'GET',
    endpoint: endpoint || '/',
    description: description || '',
    headers: headers || {},
    active: active !== false,
    createdAt: new Date().toISOString()
  }
  
  customAPIs.push(newAPI)
  res.json({ api: newAPI })
})

app.put('/api/custom-apis/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = customAPIs.findIndex(api => api.id === id)
  
  if (index === -1) {
    return res.status(404).json({ error: 'API not found' })
  }
  
  const { name, baseUrl, method, endpoint, description, headers, active } = req.body
  customAPIs[index] = {
    ...customAPIs[index],
    name,
    baseUrl,
    method: method || customAPIs[index].method,
    endpoint: endpoint || customAPIs[index].endpoint,
    description: description || customAPIs[index].description,
    headers: headers || customAPIs[index].headers,
    active: active !== undefined ? active : customAPIs[index].active,
    updatedAt: new Date().toISOString()
  }
  
  res.json({ api: customAPIs[index] })
})

app.delete('/api/custom-apis/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = customAPIs.findIndex(api => api.id === id)
  
  if (index === -1) {
    return res.status(404).json({ error: 'API not found' })
  }
  
  customAPIs.splice(index, 1)
  res.json({ message: 'API deleted successfully' })
})

app.post('/api/custom-apis/:id/test', async (req, res) => {
  const id = parseInt(req.params.id)
  const api = customAPIs.find(a => a.id === id)
  
  if (!api) {
    return res.status(404).json({ error: 'API not found' })
  }
  
  if (!api.active) {
    return res.status(400).json({ error: 'API is not active' })
  }
  
  try {
    const axios = (await import('axios')).default
    const url = `${api.baseUrl}${api.endpoint}`
    
    const config = {
      method: api.method,
      url,
      headers: {
        'Content-Type': 'application/json',
        ...api.headers
      }
    }
    
    // Add body for POST, PUT, PATCH
    if (['POST', 'PUT', 'PATCH'].includes(api.method)) {
      config.data = req.body || {}
    }
    
    const response = await axios(config)
    
    res.json({
      success: true,
      status: response.status,
      data: response.data,
      headers: response.headers
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      response: error.response?.data || null
    })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Lumen API is running' })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Lumen Backend Server running on http://localhost:${PORT}`)
})

