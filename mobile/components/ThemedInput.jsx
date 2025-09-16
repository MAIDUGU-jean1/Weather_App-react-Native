import { TextInput, useColorScheme, StyleSheet } from 'react-native'
import React from 'react'
import { Colors } from '../constants/Color'

const ThemedInput = ({style ,...props}) => {

  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    <TextInput
      style={[{color: theme.text}, style]}
      {...props}
    />
 )
}

export default ThemedInput

