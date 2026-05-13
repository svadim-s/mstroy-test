export interface TreeItem {
  id: TreeItemId
  parent: TreeItemParent
  label: string
}

export type TreeItemId = string | number
type TreeItemParent = string | number | null

export interface GridRow extends TreeItem {
  path: string[]
  category: string
}
