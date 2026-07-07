import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const [isFaceIdEnabled, setIsFaceIdEnabled] = useState(true);

  const toggleSwitch = () => setIsFaceIdEnabled(previousState => !previousState);

  return (
    <SafeAreaView style={styles.safeArea}>
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image source={require('../../assets/images/icon_face.png')} style={styles.logo} />
          <Text style={styles.headerTitle}>Campus UCE</Text>
        </View>
        <Ionicons name="notifications" size={24} color="white" />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://ui-avatars.com/api/?name=Allan+Correa&background=0D8ABC&color=fff&size=200' }} 
              style={styles.avatar} 
            />
            <View style={styles.statusDot} />
          </View>
          
          <Text style={styles.userName}>Allan Sebastian Correa</Text>
          <Text style={styles.userEmail}>acorrea@uce.edu.ec</Text>

          <View style={styles.tagsContainer}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Sistemas de Información</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Estudiante</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Ionicons name="finger-print" size={24} color="#333333" />
          <Text style={styles.sectionTitle}>Seguridad y Datos Biométricos</Text>
        </View>

        <View style={styles.securityCard}>
          
          <View style={styles.cardTop}>
            <View style={styles.cardTextContainer}>
              <Text style={styles.cardTitle}>Usar reconocimiento facial</Text>
              <Text style={styles.cardSubtitle}>
                Acceso rápido a puertas por medio de reconocimiento facial
              </Text>
            </View>
            <Switch
              trackColor={{ false: '#d3d3d3', true: '#A41818' }}
              thumbColor={'#ffffff'}
              onValueChange={toggleSwitch}
              value={isFaceIdEnabled}
              style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }} 
            />
          </View>

          <View style={styles.cardBottom}>
            <View style={styles.warningHeader}>
              <Ionicons name="alert-circle-outline" size={20} color="#000" />
              <Text style={styles.warningTitle}>En cumplimiento con la Ley Orgánica de Protección de Datos Personales (LOPDP), sus datos biométricos son encriptados y gestionados únicamente para fines de seguridad institucional.</Text>
            </View>
            <TouchableOpacity style={styles.deleteButton}>
              <Text style={styles.deleteButtonText}>Eliminar vector biométrico del servidor</Text>
            </TouchableOpacity>

            <Text style={styles.warningFooterText}>Esta acción revocará su permiso de acceso facial inmediato y eliminará permanentemente su firma digital de nuestros sistemas centrales.</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  
  header: {
    backgroundColor: '#0A0F64',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 10,
    backgroundColor: 'white',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
    padding: 3, 
    borderWidth: 1,
    borderColor: '#A41818',
    borderRadius: 65,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  statusDot: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 24,
    height: 24,
    backgroundColor: '#A41818',
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#ffffff', 
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 15,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  tag: {
    backgroundColor: '#12326C',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  tagText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#444444',
    marginLeft: 10,
  },

  securityCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden', 
    marginBottom: 40,
  },
  cardTop: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  cardTextContainer: {
    flex: 1,
    paddingRight: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
  },
  cardBottom: {
    backgroundColor: '#FCECEC', 
    padding: 20,
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  warningTitle: {
    fontSize: 14,
    color: '#333333',
    marginLeft: 8,
    fontWeight: '500',
  },
  warningDots: {
    marginLeft: 28, 
    marginBottom: 15,
    color: '#333333',
  },
  deleteButton: {
    borderWidth: 1.5,
    borderColor: '#A41818',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  deleteButtonText: {
    color: '#A41818',
    fontWeight: 'bold',
    fontSize: 13,
  },
  warningFooterText: {
    fontSize: 11,
    color: '#666666',
    marginLeft: 5,
    fontStyle: 'italic',
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: '#C8C8C8',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  logoutButtonText: {
    color: '#A41818',
    fontSize: 18,
    fontWeight: 'bold',
  },
});