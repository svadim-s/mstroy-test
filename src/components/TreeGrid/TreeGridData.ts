import type { TreeItem, TreeItemId } from '@/types/dataTree'

export class TreeStore {
  private items: TreeItem[]
  private childrenMap: Map<TreeItemId, TreeItem[]> = new Map()
  private itemsMap: Map<TreeItemId, TreeItem> = new Map()

  constructor(items: TreeItem[]) {
    this.items = [...items]
    this.buildIndex(this.items)
  }

  buildIndex(items: TreeItem[]) {
    this.itemsMap.clear()
    this.childrenMap.clear()

    for (const item of items) {
      this.itemsMap.set(item.id, item)

      if (item.parent !== null) {
        let childrenItem = this.childrenMap.get(item.parent)

        if (!childrenItem) {
          childrenItem = []
          this.childrenMap.set(item.parent, childrenItem)
        }

        childrenItem.push(item)
      }
    }
  }

  public getAll(): TreeItem[] {
    return this.items
  }

  public getItem(id: TreeItemId): TreeItem | null {
    return this.itemsMap.get(id) ?? null
  }

  public getChildren(id: TreeItemId): TreeItem[] {
    return this.childrenMap.get(id) ?? []
  }

  public getAllChildren(id: TreeItemId): TreeItem[] {
    const result: TreeItem[] = []
    const stack: TreeItemId[] = [id]

    while (stack.length) {
      const currentId = stack.pop()
      let children

      if (currentId) {
        children = this.getChildren(currentId) ?? []

        for (const child of children) {
          result.push(child)
          stack.push(child.id)
        }
      }
    }

    return result
  }

  public getAllParents(id: TreeItemId): TreeItem[] {
    const result: TreeItem[] = []
    let current = this.getItem(id)

    while (current) {
      result.unshift(current)
      if (current.parent === null) {
        break
      }
      current = this.getItem(current.parent)
    }

    return result
  }

  public addItem(item: TreeItem): void {
    this.items.push(item)
    this.itemsMap.set(item.id, item)

    if (item.parent !== null) {
      let children = this.getChildren(item.parent)

      if (!children) {
        children = []
        this.childrenMap.set(item.parent, children)
      }

      children.push(item)
    }
  }

  public removeItem(id: TreeItemId): void {
    const idsToRemove = new Set<TreeItemId>()
    idsToRemove.add(id)

    const children = this.getAllChildren(id)

    for (const child of children) {
      idsToRemove.add(child.id)
    }

    this.items = this.items.filter((item) => !idsToRemove.has(item.id))
    this.buildIndex(this.items)
  }

  updateItem(item: TreeItem): void {
    const itemData = this.getItem(item.id)
    if (!itemData) return

    const oldParent = itemData.parent

    Object.assign(itemData, item)

    if (oldParent !== item.parent) {
      this.buildIndex(this.items)
    }
  }
}

// 2 способ легче, но менее оптимальный (по скорости)
// export class TreeStore {
//   private items: TreeItem[]

//   constructor(items: TreeItem[]) {
//     this.items = [...items]
//   }

//   public getAll(): TreeItem[] {
//     return this.items
//   }

//   public getItem(id: TreeItemId): TreeItem | null {
//     return this.items.find((item) => item.id === id) || null
//   }

//   public getChildren(id: TreeItemId): TreeItem[] {
//     return this.items.filter((item) => item.parent === id)
//   }

//   public getAllChildren(id: TreeItemId): TreeItem[] {
//     const result: TreeItem[] = []
//     const stack: TreeItemId[] = [id]

//     while (stack.length) {
//       const currentId = stack.pop()
//       let children

//       if (currentId) {
//         children = this.getChildren(currentId) ?? []

//         for (const child of children) {
//           result.push(child)
//           stack.push(child.id)
//         }
//       }
//     }

//     return result
//   }

//   public getAllParents(id: TreeItemId): TreeItem[] {
//     const result: TreeItem[] = []
//     let current = this.getItem(id)

//     while (current) {
//       result.unshift(current)
//       if (current.parent === null) {
//         break
//       }
//       current = this.getItem(current.parent)
//     }

//     return result
//   }

//   public addItem(item: TreeItem): void {
//     this.items.push(item)
//   }

//   public removeItem(id: TreeItemId): void {
//     const idsToRemove = new Set<TreeItemId>()
//     idsToRemove.add(id)
//     const children = this.getAllChildren(id)

//     for (const child of children) {
//       idsToRemove.add(child.id)
//     }
//     this.items = this.items.filter((item) => !idsToRemove.has(item.id))
//   }

//   updateItem(item: TreeItem): void {
//     const index = this.items.findIndex((i) => i.id === item.id)
//     if (index === -1) {
//       return
//     }
//     this.items[index] = item
//   }
// }
