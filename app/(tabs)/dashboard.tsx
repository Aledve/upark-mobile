import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardScreen() {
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
        
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>U-Park Control</Text>
          <Text style={styles.subTitle}>Bienvenido al sistema de seguridad vehicular</Text>
        </View>

        <View style={styles.vehicleCard}>
          <View style={styles.vehicleInfo}>
            <Text style={styles.vehicleLabel}>Vehiculo Registrado</Text>
            <Text style={styles.vehicleName}>Mitsubishi Montero</Text>
            <View style={styles.platePill}>
              <Text style={styles.plateText}>PDX-1234</Text>
            </View>
          </View>
          
          <View style={styles.vehicleRight}>
            <Ionicons name="car-sport-outline" size={60} color="#1D4C9A" />
            <TouchableOpacity style={styles.manageButton}>
              <Text style={styles.manageButtonText}>Gestionar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.capacityCard}>
          <View style={styles.capacityRow}>
            <View>
              <Text style={styles.capacityTitle}>Capacidad Real</Text>
              <Text style={styles.capacitySubtitle}>Estacionamiento Central</Text>
            </View>
            <View style={styles.percentageContainer}>
              <Text style={styles.percentageText}>72%</Text>
              <Text style={styles.percentageLabel}>Ocupado</Text>
            </View>
          </View>

          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: '72%' }]} />
          </View>

          <View style={styles.capacityFooter}>
            <Text style={styles.capacityFooterText}>Libres: 42 espacios</Text>
            <Text style={styles.capacityFooterText}>Total: 150</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Ionicons name="time-outline" size={20} color="#000" />
              <Text style={styles.statLabel}>Permanencia{"\n"}Promedio</Text>
            </View>
            <Text style={styles.statValue}>4.5 h</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Ionicons name="bar-chart-outline" size={20} color="#000" />
              <Text style={styles.statLabel}>Uso semanal{"\n"}</Text> 
            </View>
            <Text style={styles.statValue}>+12%</Text>
          </View>

        </View>

        <View style={styles.activityHeader}>
          <Text style={styles.activityTitle}>Actividad Reciente</Text>
          <TouchableOpacity>
            <Text style={styles.activityLink}>Ver todo</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.activityItem, { borderLeftColor: '#A41818' }]}>
          <View style={[styles.activityCircle, { backgroundColor: '#ECA8A8' }]} />
          <View style={styles.activityContent}>
            <Text style={styles.activityItemTitle}>Entrada - Puerta Norte</Text>
            <View style={styles.activityTagsRow}>
              <View style={styles.tagFacial}><Text style={styles.tagText}>Facial</Text></View>
              <Text style={styles.tagStatusGreen}>• Validado</Text>
            </View>
          </View>
          <Text style={styles.activityTime}>11:00 AM</Text>
        </View>

        {/* Item 2 - Salida QR */}
        <View style={[styles.activityItem, { borderLeftColor: '#12326C' }]}>
          <View style={[styles.activityCircle, { backgroundColor: '#1D4C9A' }]} />
          <View style={styles.activityContent}>
            <Text style={styles.activityItemTitle}>Salida - Puerta Sur</Text>
            <View style={styles.activityTagsRow}>
              <View style={styles.tagFacial}><Text style={styles.tagText}>QR</Text></View>
              <Text style={styles.tagStatusGreen}>• Finalizado</Text>
            </View>
          </View>
          <Text style={styles.activityTime}>12:00 AM</Text>
        </View>

        {/* Item 3 - Entrada Historial */}
        <View style={[styles.activityItem, { borderLeftColor: '#A41818' }]}>
          <View style={[styles.activityCircle, { backgroundColor: '#ECA8A8' }]} />
          <View style={styles.activityContent}>
            <Text style={styles.activityItemTitle}>Entrada - Puerta Este</Text>
            <View style={styles.activityTagsRow}>
              <View style={styles.tagFacial}><Text style={styles.tagText}>Facial</Text></View>
              <Text style={styles.tagStatusGray}>• Historial</Text>
            </View>
          </View>
          <Text style={styles.activityTime}>Ayer 11:00 AM</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  
  // --- Header ---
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

  // --- Títulos ---
  titleSection: {
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  subTitle: {
    fontSize: 14,
    color: '#555555',
  },

  // --- Tarjeta de Vehículo ---
  vehicleCard: {
    backgroundColor: '#0F204C', 
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  vehicleInfo: {
    flex: 1,
  },
  vehicleLabel: {
    color: '#4DA3FF', // Azul claro
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  vehicleName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  platePill: {
    backgroundColor: '#1D4C9A', // Azul intermedio
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  plateText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  vehicleRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  manageButton: {
    backgroundColor: '#A41818',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  manageButtonText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // --- Tarjeta de Capacidad ---
  capacityCard: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  capacityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  capacityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  capacitySubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  percentageContainer: {
    alignItems: 'flex-end',
  },
  percentageText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#A41818',
  },
  percentageLabel: {
    fontSize: 11,
    color: '#F07171',
    fontWeight: 'bold',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#A41818',
    borderRadius: 4,
  },
  capacityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  capacityFooterText: {
    fontSize: 11,
    color: '#555',
    fontWeight: '600',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    width: '48%', 
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 16,
    padding: 15,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 11,
    color: '#333',
    marginLeft: 8,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#A41818',
    textAlign: 'center',
  },

  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 15,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  activityLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#A41818',
  },
  
  // Elementos (Lista)
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderLeftWidth: 4,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    // Sombra sutil
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  activityCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityItemTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  activityTagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagFacial: {
    backgroundColor: '#FCECEC',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  tagText: {
    fontSize: 10,
    color: '#A41818',
    fontWeight: 'bold',
  },
  tagStatusGreen: {
    fontSize: 10,
    color: '#28A745',
    fontWeight: '600',
  },
  tagStatusGray: {
    fontSize: 10,
    color: '#666',
    fontWeight: '600',
  },
  activityTime: {
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
  },
});