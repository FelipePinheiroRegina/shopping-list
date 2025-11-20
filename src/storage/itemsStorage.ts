import AsyncStorage from '@react-native-async-storage/async-storage'
import { FilterStatus } from '../types/filter-status'

const ITEMS_STORAGE_KEY = '@shoppinglist:items'

export type ItemStorage = {
  id: string
  status: FilterStatus
  description: string
}

async function get(): Promise<ItemStorage[]> {
  try {
    const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY)

    return storage ? JSON.parse(storage) : []
  } catch (error) {
    throw new Error('get_items: ' + error)
  }
}

async function getByStatus(
  status: FilterStatus | null,
): Promise<ItemStorage[]> {
  const items = await get()

  return items.filter((item) => (status ? item.status === status : true))
}

async function save(items: ItemStorage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    throw new Error('save_items: ' + error)
  }
}

async function add(newItem: ItemStorage): Promise<ItemStorage[]> {
  const items = await get()
  const updatedItems = [newItem, ...items]
  await save(updatedItems)
  return updatedItems
}

async function exclude(id: string): Promise<ItemStorage[]> {
  const items = await get()
  const updatedItems = items.filter((item) => item.id !== id)
  await save(updatedItems)
  return updatedItems
}

async function clear(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ITEMS_STORAGE_KEY)
  } catch (error) {
    throw new Error('clear_items: ' + error)
  }
}

async function updateStatus(id: string): Promise<ItemStorage[]> {
  const items = await get()
  const updatedItems = items.map((item) => {
    if (item.id === id) {
      return {
        ...item,
        status:
          item.status === FilterStatus.DONE
            ? FilterStatus.PENDING
            : FilterStatus.DONE,
      }
    }

    return item
  })
  await save(updatedItems)
  return updatedItems
}

export const itemsStorage = {
  get,
  getByStatus,
  add,
  exclude,
  updateStatus,
  clear,
}
