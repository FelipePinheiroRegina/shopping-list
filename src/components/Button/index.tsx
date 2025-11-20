import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'
import { styles } from './styles'

interface ButtonProps extends TouchableOpacityProps {
  label: string
}

export function Button({ label = '', ...props }: ButtonProps) {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.8} {...props}>
      <Text style={styles.title}>{label}</Text>
    </TouchableOpacity>
  )
}
