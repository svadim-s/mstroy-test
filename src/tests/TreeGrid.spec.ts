import { TreeStore } from '@/components/TreeGrid/TreeGridData'
import type { TreeItem } from '@/types/dataTree'
import { describe, it, expect, beforeEach } from 'vitest'

const mockItems: TreeItem[] = [
  { id: 1, parent: null, label: 'Айтем 1' },
  { id: '91064cee', parent: 1, label: 'Айтем 2' },
  { id: 3, parent: 1, label: 'Айтем 3' },
  { id: 4, parent: '91064cee', label: 'Айтем 4' },
  { id: 5, parent: '91064cee', label: 'Айтем 5' },
  { id: 6, parent: '91064cee', label: 'Айтем 6' },
  { id: 7, parent: 4, label: 'Айтем 7' },
  { id: 8, parent: 4, label: 'Айтем 8' },
]

describe('TreeStore class', () => {
  let store: TreeStore

  beforeEach(() => {
    store = new TreeStore(mockItems)
  })

  it('getAll', () => {
    expect(store.getAll()).toEqual(mockItems)
  })

  it('getItem', () => {
    expect(store.getItem(1)).toEqual({ id: 1, parent: null, label: 'Айтем 1' })
    expect(store.getItem(9)).toBeNull()
  })

  it('getChildren', () => {
    expect(store.getChildren(1)).toEqual([
      { id: '91064cee', parent: 1, label: 'Айтем 2' },
      { id: 3, parent: 1, label: 'Айтем 3' },
    ])

    expect(store.getChildren(9)).toEqual([])
  })

  it('getAllChildren', () => {
    expect(store.getAllChildren('91064cee')).toEqual([
      { id: 4, parent: '91064cee', label: 'Айтем 4' },
      { id: 5, parent: '91064cee', label: 'Айтем 5' },
      { id: 6, parent: '91064cee', label: 'Айтем 6' },
      { id: 7, parent: 4, label: 'Айтем 7' },
      { id: 8, parent: 4, label: 'Айтем 8' },
    ])
    expect(store.getAllChildren(4)).toEqual([
      { id: 7, parent: 4, label: 'Айтем 7' },
      { id: 8, parent: 4, label: 'Айтем 8' },
    ])
    expect(store.getAllChildren(8)).toEqual([])
    expect(store.getAllChildren(100)).toEqual([])
  })

  it('getAllParents', () => {
    expect(store.getAllParents(8)).toEqual([
      { id: 1, parent: null, label: 'Айтем 1' },
      { id: '91064cee', parent: 1, label: 'Айтем 2' },
      { id: 4, parent: '91064cee', label: 'Айтем 4' },
      { id: 8, parent: 4, label: 'Айтем 8' },
    ])
    expect(store.getAllParents(1)).toEqual([{ id: 1, parent: null, label: 'Айтем 1' }])
    expect(store.getAllParents(9)).toEqual([])
  })

  it('addItem', () => {
    const newItem = {
      id: 100,
      parent: 1,
      label: 'Новый айтем',
    }

    store.addItem(newItem)

    expect(store.getItem(100)).toEqual(newItem)
    expect(store.getChildren(1)).toContainEqual(newItem)
    expect(store.getAll()).toContainEqual(newItem)
  })

  it('removeItem', () => {
    store.removeItem('91064cee')

    expect(store.getItem('91064cee')).toBeNull()
    expect(store.getItem(4)).toBeNull()
    expect(store.getItem(5)).toBeNull()
    expect(store.getItem(6)).toBeNull()
    expect(store.getItem(7)).toBeNull()
    expect(store.getItem(8)).toBeNull()
    expect(store.getItem(1)).toEqual({ id: 1, parent: null, label: 'Айтем 1' })
    expect(store.getAll()).toEqual([
      { id: 1, parent: null, label: 'Айтем 1' },
      { id: 3, parent: 1, label: 'Айтем 3' },
    ])

    store.removeItem(200)

    expect(store.getAll()).toEqual([
      { id: 1, parent: null, label: 'Айтем 1' },
      { id: 3, parent: 1, label: 'Айтем 3' },
    ])
  })

  it('updateItem', () => {
    store.updateItem({
      id: 1,
      parent: null,
      label: 'Обновленный айтем',
    })

    expect(store.getItem(1)).toEqual({
      id: 1,
      parent: null,
      label: 'Обновленный айтем',
    })
  })
})
