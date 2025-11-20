import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'
import { styles } from './styles'
import { FilterStatus } from '@/src/types/filter-status'
import { StatusIcon } from '../StatusIcon'

interface FilterProps extends TouchableOpacityProps {
  status: FilterStatus
  isActive: boolean
}

export function Filter({ status, isActive, ...props }: FilterProps) {
  return (
    <TouchableOpacity
      style={[styles.container, { opacity: isActive ? 1 : 0.5 }]}
      {...props}
    >
      <StatusIcon status={status} />

      <Text style={styles.text}>
        {status === FilterStatus.DONE ? 'Purchased' : 'Pending'}
      </Text>
    </TouchableOpacity>
  )
}
