import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native'
import { styles } from './styles'
import { FilterStatus } from '@/src/types/filter-status'
import { StatusIcon } from '../StatusIcon'
import { Trash2 } from 'lucide-react-native'

type ItemData = {
  status: FilterStatus
  description: string
}

interface ItemProps {
  data: ItemData
  onExclude: VoidFunction
  onStatus: VoidFunction
}

export function Item({ data, onStatus, onExclude }: ItemProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.statusButton}
        activeOpacity={0.8}
        onPress={onStatus}
      >
        <StatusIcon status={data.status} />
      </TouchableOpacity>

      <Text style={styles.description}>{data.description}</Text>

      <TouchableOpacity
        style={styles.exclude}
        activeOpacity={0.8}
        onPress={onExclude}
      >
        <Trash2 color="#828282" />
      </TouchableOpacity>
    </View>
  )
}
