import { Tabs } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          height: 85,
          paddingTop: 10,
        },
      }}>
      
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <Image 
                source={require('../../assets/images/icon_face.png')} 
                style={{ 
                  width: 24, 
                  height: 24, 
                  tintColor: focused ? '#ffffff' : '#000000' 
                }} 
                resizeMode="contain"
              />
              
              <Text style={[styles.tabText, { color: focused ? '#ffffff' : '#000000' }]}>
                Scanner
              </Text>
            </View>
          ),
        }}
      />
      
      <Tabs.Screen
        name="dashboard"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <Image 
                source={require('../../assets/images/icon_dashboard.png')} 
                style={{ 
                  width: 24, 
                  height: 24, 
                  tintColor: focused ? '#ffffff' : '#000000' 
                }} 
                resizeMode="contain"
              />
              <Text style={[styles.tabText, { color: focused ? '#ffffff' : '#000000' }]}>
                Dashboard
              </Text>
            </View>
          ),
        }}
      />
      
      <Tabs.Screen
        name="access"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <Image 
                source={require('../../assets/images/icon_access.png')} 
                style={{ 
                  width: 24, 
                  height: 24, 
                  tintColor: focused ? '#ffffff' : '#000000' 
                }} 
                resizeMode="contain"
              />
              <Text style={[styles.tabText, { color: focused ? '#ffffff' : '#000000' }]}>
                Access
              </Text>
            </View>
          ),
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <Image 
                source={require('../../assets/images/icon_profile.png')} 
                style={{ 
                  width: 24, 
                  height: 24, 
                  tintColor: focused ? '#ffffff' : '#000000' 
                }} 
                resizeMode="contain"
              />
              <Text style={[styles.tabText, { color: focused ? '#ffffff' : '#000000' }]}>
                Profile
              </Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    width: 75, 
    borderRadius: 18, 
    backgroundColor: 'transparent', 
  },
  tabItemActive: {
    backgroundColor: '#A41818', // 
  },
  tabText: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
});