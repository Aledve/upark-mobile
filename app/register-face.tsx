import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import api from '@/lib/api';
import { clearPendingRegistration, getPendingRegistration } from '@/lib/pending-registration';

export default function RegisterFaceScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Centra tu rostro para finalizar el registro');
  const pendingRegistration = getPendingRegistration();


  if (!pendingRegistration) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>No hay un registro pendiente.</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={() => router.replace('/register')}>
          <Text style={styles.buttonText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>UPark necesita permiso de cámara.</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={requestPermission}>
            <Text style={styles.buttonText}>Conceder Permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleFaceEnrollment = async () => {
    if (!cameraRef.current) return;

    setLoading(true);
    setMessage('Registrando rostro...');

    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      const formData = new FormData();
      formData.append('file', {
        uri: photo.uri,
        name: 'rostro.jpg',
        type: 'image/jpeg',
      } as any);

      await api.post(`/acceso/enrolar/${pendingRegistration.personId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      clearPendingRegistration();
      Alert.alert('Cuenta creada', 'La cuenta fue creada correctamente.', [
        {
          text: 'Continuar',
          onPress: () => router.replace('/login'),
        },
      ]);
    } catch (error: any) {
      const backendMessage =
        error?.response?.data?.detail ??
        error?.response?.data?.message ??
        'No se pudo completar el enrolamiento facial.';

      setMessage(String(backendMessage));
      Alert.alert('Error', String(backendMessage));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={StyleSheet.absoluteFillObject} facing="front" ref={cameraRef} />

      <View style={styles.overlay}>
        <View style={styles.floatingHeader}>
            <View style={styles.headerLeft}>
                <Image source={require('../assets/images/icon_face.png')} style={styles.logo} />
                <Text style={styles.headerTitle}>Campus UCE</Text>
            </View>
        </View>

        <View style={styles.focusFrame} />

        <View style={styles.bottomSheet}>
            <Text style={styles.sheetTitle}>Registro Facial</Text>
            <Text style={styles.messageText}>{message}</Text>

            <TouchableOpacity
              style={[styles.primaryButton, loading && styles.disabledButton]}
              onPress={handleFaceEnrollment}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.buttonText}>Capturar Rostro</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={() => router.back()} disabled={loading}>
              <Text style={styles.secondaryButtonText}>Volver</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000',
    },
    overlay: {
      flex: 1,
      justifyContent: 'space-between',
    },
    floatingHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: 'rgba(10, 15, 100, 0.85)',
      marginTop: 60,
      marginHorizontal: 20,
      padding: 12,
      borderRadius: 25,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    logo: {
      width: 28,
      height: 28,
      marginRight: 8,
      backgroundColor: 'transparent',
    },
    headerTitle: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    focusFrame: {
      width: 280,
      height: 280,
      alignSelf: 'center',
      borderWidth: 2,
      borderColor: 'rgba(255, 255, 255, 0.6)',
      borderRadius: 20,
      borderStyle: 'dashed',
    },
    bottomSheet: {
      backgroundColor: '#ffffff',
      borderTopLeftRadius: 35,
      borderTopRightRadius: 35,
      paddingHorizontal: 30,
      paddingTop: 30,
      paddingBottom: 55,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -5 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 20,
    },
    sheetTitle: {
      fontSize: 22,
      fontWeight: '900',
      color: '#0A0F64',
      marginBottom: 8,
    },
    messageText: {
      fontSize: 16,
      color: '#666666',
      marginBottom: 25,
      textAlign: 'center',
    },
    primaryButton: {
      backgroundColor: '#A41818',
      width: '100%',
      paddingVertical: 18,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    secondaryButton: {
      marginTop: 12,
      paddingVertical: 12,
    },
    secondaryButtonText: {
      color: '#0A0F64',
      fontSize: 16,
      fontWeight: 'bold',
    },
    disabledButton: {
      backgroundColor: '#7A80B4',
    },
    buttonText: {
      color: 'white',
      fontSize: 18,
      fontWeight: 'bold',
    },
    permissionContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'white',
      padding: 30,
    },
    permissionText: {
      fontSize: 18,
      marginBottom: 30,
      textAlign: 'center',
      color: '#333',
    },
});
