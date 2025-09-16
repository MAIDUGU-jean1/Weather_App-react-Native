import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
// import {Colors} from '../constants/Color'
import { StatusBar } from 'expo-status-bar'

const DashboardLayout = () => {

  return (
   <>
    <StatusBar value="auto"/>
    <Stack>
        <Stack.Screen name='main' options={{ headerShown: false }}/>
    </Stack>
   </>
  )
}

export default DashboardLayout

const styles = StyleSheet.create({})