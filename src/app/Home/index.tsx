import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './styles'
import { Button } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { Filter } from '@/src/components/Filter'
import { FilterStatus } from '@/src/types/filter-status'
import { Item } from '@/src/components/Item'
import { useState } from 'react'

const ITEMS = [
  { id: '1', status: FilterStatus.DONE, description: '1 pack of coffee' },
  { id: '2', status: FilterStatus.PENDING, description: '1 pack of rice' },
  { id: '3', status: FilterStatus.DONE, description: '5 lemons' },
  { id: '4', status: FilterStatus.PENDING, description: '5 apples' },
  { id: '5', status: FilterStatus.DONE, description: '3 beets' },
  { id: '6', status: FilterStatus.PENDING, description: '2 carrots' },
  { id: '7', status: FilterStatus.DONE, description: '1 lettuce' },
  { id: '8', status: FilterStatus.PENDING, description: '1 pack of beans' },
  { id: '9', status: FilterStatus.DONE, description: '12 eggs' },
  { id: '10', status: FilterStatus.PENDING, description: '1 bottle of oil' },
  { id: '11', status: FilterStatus.DONE, description: '1 pack of sugar' },
  { id: '12', status: FilterStatus.PENDING, description: '1 pack of salt' },
  {
    id: '13',
    status: FilterStatus.DONE,
    description: '1 pack of powdered milk',
  },
  { id: '14', status: FilterStatus.PENDING, description: '2 tomatoes' },
  { id: '15', status: FilterStatus.DONE, description: '1 onion' },
  { id: '16', status: FilterStatus.PENDING, description: '1 mango' },
  { id: '17', status: FilterStatus.DONE, description: '2 oranges' },
  { id: '18', status: FilterStatus.PENDING, description: '1 spaghetti pack' },
  { id: '19', status: FilterStatus.DONE, description: '1 tomato sauce' },
  { id: '20', status: FilterStatus.PENDING, description: '1 butter' },
  { id: '21', status: FilterStatus.DONE, description: '1 Minas cheese' },
  { id: '22', status: FilterStatus.PENDING, description: '1 tray of chicken' },
  { id: '23', status: FilterStatus.DONE, description: '2 sodas' },
  { id: '24', status: FilterStatus.PENDING, description: '1 pack of cookies' },
  { id: '25', status: FilterStatus.DONE, description: '1 cereal box' },
  {
    id: '26',
    status: FilterStatus.PENDING,
    description: '1 pack of sliced bread',
  },
  { id: '27', status: FilterStatus.DONE, description: '1 bottle of juice' },
  { id: '28', status: FilterStatus.PENDING, description: '1 yogurt cup' },
  { id: '29', status: FilterStatus.DONE, description: '1 pack of flour' },
  { id: '30', status: FilterStatus.PENDING, description: '1 milk carton' },
]

export function Home() {
  const [items, setItems] = useState(ITEMS)
  function handlePress() {
    console.log('seila')
  }

  return (
    <View style={styles.container}>
      <Image source={require('@/assets/logo.png')} style={styles.logo} />

      <View style={styles.form}>
        <Input placeholder="Nome do produto..." />
        <Button label="Adicionar" onPress={handlePress} />
      </View>

      <View style={styles.content}>
        <View style={styles.filterHeader}>
          <Filter isActive={true} status={FilterStatus.DONE} />
          <Filter isActive={false} status={FilterStatus.PENDING} />

          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={{
                status: FilterStatus.DONE,
                description: item.description,
              }}
              onExclude={() => console.log('exclude item: ' + item.id)}
              onStatus={() => console.log('change status')}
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
