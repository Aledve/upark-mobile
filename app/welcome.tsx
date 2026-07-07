import { router } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const WelcomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Bienvenido</Text>
        <Text style={styles.title1}>Nombre App</Text>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.buttonText}>Iniciar sesíon</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1472',
  },
  content: {
    flex: 1,
    justifyContent: 'Center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 43.77,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  title1: {
    fontSize: 55.67,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#0F1472',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WelcomeScreen;