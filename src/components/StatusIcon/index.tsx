import { FilterStatus } from '@/src/types/filter-status'
import { CheckCircle, CircleDashed } from 'lucide-react-native'

export function StatusIcon({ status }: { status: FilterStatus }) {
  return status === FilterStatus.DONE ? (
    <CheckCircle size={18} color="#2c46b1" />
  ) : (
    <CircleDashed size={18} color="#000" />
  )
}
