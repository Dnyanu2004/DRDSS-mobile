import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

const RootLayout = () => {
  return (
    <>
    <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="signup"/>
        <Stack.Screen name="login"/>
        <Stack.Screen name="verify_otp"/>
        <Stack.Screen name="Registration"/> 
        <Stack.Screen name="Doorstep_req"/>
        <Stack.Screen name="Doorstep_service"/>
        <Stack.Screen name="Appoint_ongoing"/>

    </Stack>
    <StatusBar backgroundColor='white' style='dark'/>
    </>
  )
}

export default RootLayout