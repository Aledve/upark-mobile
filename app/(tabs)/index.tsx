import axios from 'axios';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Apunta tu rostro a la cámara');

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.messageText}>UPark necesita permiso de cámara.</Text>
        <Button onPress={requestPermission} title="Conceder Permiso" />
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
      <CameraView style={styles.camera} facing="front" ref={cameraRef}>
        <View style={styles.overlay}>
          <View style={styles.messageBox}>
            {loading ? <ActivityIndicator size="large" color="white" /> : <Text style={styles.messageText}>{message}</Text>}
          </View>
          <Button title="Escanear Rostro" onPress={takePictureAndVerify} disabled={loading} />
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  camera: { flex: 1 },
  overlay: { 
    flex: 1, 
    justifyContent: 'flex-end', // Mantiene los botones abajo
    paddingBottom: 50,          // Agregamos espacio extra abajo
    paddingHorizontal: 20
  },
  messageBox: { 
    backgroundColor: 'rgba(0,0,0,0.7)', 
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 30,           // Esta línea separa el texto de los botones
    alignItems: 'center' 
  },
  messageText: { 
    color: 'white', 
    fontSize: 18, 
    textAlign: 'center' 
  }
});