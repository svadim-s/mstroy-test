<template>
  <div class="table">
    <ag-grid-vue
      class="grid"
      :rowData="rowData"
      :columnDefs="columnDefs"
      :treeData="true"
      :animateRows="true"
      :groupDefaultExpanded="-1"
      :getDataPath="getDataPath"
      :autoGroupColumnDef="autoGroupColumnDef"
      :pagination="pagination"
      :paginationPageSize="paginationPageSize"
      :paginationPageSizeSelector="paginationPageSizeSelector"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { AgGridVue } from 'ag-grid-vue3'

import type { ColDef, GetDataPath } from 'ag-grid-community'
import type { GridRow, TreeItem } from '@/types/dataTree'
import { TreeStore } from './TreeGridData'

const pagination = true
const paginationPageSize = 10
const paginationPageSizeSelector = [10, 25, 50]

const items = ref<TreeItem[]>([
  { id: 1, parent: null, label: 'Айтем 1' },
  { id: '91064cee', parent: 1, label: 'Айтем 2' },
  { id: 3, parent: 1, label: 'Айтем 3' },
  { id: 4, parent: '91064cee', label: 'Айтем 4' },
  { id: 5, parent: '91064cee', label: 'Айтем 5' },
  { id: 6, parent: '91064cee', label: 'Айтем 6' },
  { id: 7, parent: 4, label: 'Айтем 7' },
  { id: 8, parent: 4, label: 'Айтем 8' },
])

const treeStore = ref(new TreeStore(items.value))

const rowData = computed<GridRow[]>(() => {
  return treeStore.value.getAll().map((item) => {
    const path = treeStore.value.getAllParents(item.id).map((item) => item.label)

    return {
      ...item,
      path,
      category: treeStore.value.getChildren(item.id).length ? 'Группа' : 'Элемент',
    }
  })
})

const columnDefs = ref<ColDef[]>([
  {
    headerName: '№ п/п',
    valueGetter: (params) => {
      const rowIndex = params.node?.rowIndex
      return typeof rowIndex === 'number' ? rowIndex + 1 : ''
    },
    width: 100,
    pinned: 'left',
  },
  {
    field: 'label',
    headerName: 'Название',
    flex: 1,
  },
])

const getDataPath: GetDataPath = (data) => {
  return data.path
}

const autoGroupColumnDef: ColDef = {
  headerName: 'Категория',
  cellRendererParams: {
    suppressCount: true,
    innerRenderer: (params: any) => params.value,
  },
}
</script>

<style scoped>
.table {
  width: 70%;
  height: 100vh;
}

.grid {
  width: 100%;
  height: 100%;
}
</style>
