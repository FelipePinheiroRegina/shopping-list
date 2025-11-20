import {
  Alert,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { styles } from './styles'
import { Button } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { Filter } from '@/src/components/Filter'
import { FilterStatus } from '@/src/types/filter-status'
import { Item } from '@/src/components/Item'
import { useEffect, useState } from 'react'
import { ItemStorage, itemsStorage } from '@/src/storage/itemsStorage'

export function Home() {
  const [items, setItems] = useState<ItemStorage[]>([])
  const [filterStatus, setFilterStatus] = useState<FilterStatus>(
    FilterStatus.PENDING,
  )
  const [nameItem, setNameItem] = useState('')

  function handleChangeFilterStatus(status: FilterStatus) {
    setFilterStatus(status)
  }

  async function handleAddItem() {
    if (nameItem.trim().length === 0) {
      return Alert.alert('Add item', 'Please enter the item name.')
    }

    const newItem: ItemStorage = {
      id: Math.random().toString(36).substring(2, 9),
      description: nameItem,
      status: FilterStatus.PENDING,
    }

    await itemsStorage.add(newItem)
    await getItemsByStatus()
    setFilterStatus(FilterStatus.PENDING)
    setNameItem('')
  }

  async function handleExcludeItem(id: string) {
    try {
      await itemsStorage.exclude(id)
      await getItemsByStatus()
    } catch (error) {
      return Alert.alert('Exclude item', 'Could not exclude the item.')
    }
  }

  async function handleChangeStatusItem(id: string) {
    try {
      await itemsStorage.updateStatus(id)
      await getItemsByStatus()
    } catch (error) {
      return Alert.alert('Update Status', 'Could not update the item status.')
    }
  }

  function handleClearItems() {
    Alert.alert('Info', 'Are you sure you want to delete all items?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Yes',
        onPress: () => onClear(),
      },
    ])
  }

  async function onClear() {
    try {
      await itemsStorage.clear()
      setItems([])
    } catch (error) {
      Alert.alert('Clear Items', 'Could not clear items.')
    }
  }

  async function getItemsByStatus() {
    try {
      const response = await itemsStorage.getByStatus(filterStatus)

      setItems(response)
    } catch (error) {
      Alert.alert('Get Items', 'Could not load items.')
    }
  }

  useEffect(() => {
    getItemsByStatus()
  }, [filterStatus])

  return (
    <View style={styles.container}>
      <Image source={require('@/assets/logo.png')} style={styles.logo} />

      <View style={styles.form}>
        <Input
          placeholder="Name item shopping..."
          value={nameItem}
          onChangeText={(e) => setNameItem(e)}
        />
        <Button label="Add item" onPress={handleAddItem} />
      </View>

      <View style={styles.content}>
        <View style={styles.filterHeader}>
          <Filter
            isActive={filterStatus === FilterStatus.PENDING}
            status={FilterStatus.PENDING}
            onPress={() => handleChangeFilterStatus(FilterStatus.PENDING)}
          />
          <Filter
            isActive={filterStatus === FilterStatus.DONE}
            status={FilterStatus.DONE}
            onPress={() => handleChangeFilterStatus(FilterStatus.DONE)}
          />

          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearItems}
          >
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={{
                status: item.status,
                description: item.description,
              }}
              onExclude={() => handleExcludeItem(item.id)}
              onStatus={() => handleChangeStatusItem(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => (
            <Text style={styles.empty}>Empty Items</Text>
          )}
        />
      </View>
    </View>
  )
}
