import { useState, useCallback } from 'react'

export interface CrudState<T extends { id: string }> {
  items: T[]
  editingItem: T | null
  isFormOpen: boolean
  deleteTarget: T | null
  addItem: (item: T) => void
  updateItem: (item: T) => void
  deleteItem: (id: string) => void
  openCreate: () => void
  openEdit: (item: T) => void
  openDelete: (item: T) => void
  closeForm: () => void
  closeDelete: () => void
}

export function useCrudState<T extends { id: string }>(initial: T[]): CrudState<T> {
  const [items, setItems] = useState<T[]>(initial)
  const [editingItem, setEditingItem] = useState<T | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<T | null>(null)

  const addItem = useCallback((item: T) => {
    setItems(prev => [...prev, item])
  }, [])

  const updateItem = useCallback((item: T) => {
    setItems(prev => prev.map(i => (i.id === item.id ? item : i)))
  }, [])

  const deleteItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }, [])

  const openCreate = useCallback(() => { setEditingItem(null); setIsFormOpen(true) }, [])
  const openEdit = useCallback((item: T) => { setEditingItem(item); setIsFormOpen(true) }, [])
  const openDelete = useCallback((item: T) => { setDeleteTarget(item) }, [])
  const closeForm = useCallback(() => { setIsFormOpen(false); setEditingItem(null) }, [])
  const closeDelete = useCallback(() => { setDeleteTarget(null) }, [])

  return { items, editingItem, isFormOpen, deleteTarget, addItem, updateItem, deleteItem, openCreate, openEdit, openDelete, closeForm, closeDelete }
}
