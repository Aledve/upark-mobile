import axios from 'axios';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Apunta tu rostro a la cámara');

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

  const takePictureAndVerify = async () => {
      if (!cameraRef.current) return;
      setLoading(true);
      setMessage('Analizando rostro...');

      try {
        const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
        const formData = new FormData();
        formData.append('file', {
          uri: photo.uri,
          name: 'rostro.jpg',
          type: 'image/jpeg',
        } as any);

        const BACKEND_URL = 'http://192.168.0.233:8000/acceso/verificar';

        const response = await axios.post(BACKEND_URL, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (response.data.acceso) {
          setMessage(`Acceso Permitido: ${response.data.persona}`);
        } else {
          setMessage('Acceso Denegado.');
        }
      } catch (error) {
        console.error(error);
        setMessage('Error de conexión con el servidor.');
      } finally {
        setLoading(false);
        setTimeout(() => setMessage('Apunta tu rostro a la cámara'), 3000);
      }
    };

  return (
    <View style={styles.container}>
      
      <CameraView style={StyleSheet.absoluteFillObject} facing="front" ref={cameraRef} />

      {/* CAPA SUPERPUESTA */}
      <View style={styles.overlay}>
        <View style={styles.floatingHeader}>
            <View style={styles.headerLeft}>
                <Image source={require('../../assets/images/icon_face.png')} style={styles.logo} />
                <Text style={styles.headerTitle}>Campus UCE</Text>
            </View>
            <View style={styles.statusPill}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Libres: 14/50</Text>
            </View>
        </View>

        <View style={styles.focusFrame}>

        </View>

        <View style={styles.bottomSheet}>
            <Text style={styles.sheetTitle}>Control de Acceso</Text>
            <Text style={styles.messageText}>{message}</Text>

            <TouchableOpacity 
              style={[styles.primaryButton, loading && styles.disabledButton]} 
              onPress={takePictureAndVerify} 
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.buttonText}>Escanear Rostro</Text>
              )}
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

    // --- Header Flotante ---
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
    statusPill: {
      flexDirection: 'row',
      backgroundColor: '#ffffff',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      alignItems: 'center',
    },
    statusDot: {
      width: 8,
      height: 8,
      backgroundColor: '#34C759', 
      borderRadius: 4,
      marginRight: 6,
    },
    statusText: {
      fontSize: 12,
      color: '#333333',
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
      paddingBottom: 40, 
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
    
    // --- Botón Principal ---
    primaryButton: {
      backgroundColor: '#A41818',
      width: '100%',
      paddingVertical: 18,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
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