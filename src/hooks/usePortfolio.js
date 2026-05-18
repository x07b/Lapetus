import { useState, useEffect } from 'react'

const STORAGE_KEY = 'lapetus_portfolio_items'

export const usePortfolio = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  // Load items from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setItems(JSON.parse(stored))
    }
    setLoading(false)
  }, [])

  // Save items to localStorage
  const saveItems = (newItems) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems))
    setItems(newItems)
  }

  const addItem = (item) => {
    const newItem = {
      id: Date.now(),
      ...item
    }
    const updated = [...items, newItem]
    saveItems(updated)
    return newItem
  }

  const updateItem = (id, updates) => {
    const updated = items.map(item => 
      item.id === id ? { ...item, ...updates } : item
    )
    saveItems(updated)
  }

  const deleteItem = (id) => {
    const updated = items.filter(item => item.id !== id)
    saveItems(updated)
  }

  return { items, loading, addItem, updateItem, deleteItem }
}
