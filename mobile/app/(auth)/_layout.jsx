import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Colors } from '../../constants/Color'
import { useColorScheme } from 'react-native'

const AuthLayout = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
   <>
    <StatusBar style="auto"/>

    <Stack screenOptions={{ 
        animation: 'none',
        headerStyle: {backgroundColor: theme.navBackground},
         headerTintColor: theme.iconColor,
     }}/>


   </>
  )
}

export default AuthLayout

