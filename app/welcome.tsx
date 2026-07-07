import { router } from 'expo-router';
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.headerContainer}>
            <Text style={styles.subtitle}>Bienvenido</Text>
            <Text style={styles.title}>Name App</Text>
        </View>
        <Image 
            source={require('../assets/images/icon_face.png')} 
            style={styles.image} 
            resizeMode="contain"
        />
        <View style={styles.footerContainer}>
            <TouchableOpacity style={styles.button} onPress={() => router.push('/login')}>
                <Text style={styles.buttonText}>Iniciar Sesión</Text>
            </TouchableOpacity>
            <View style={styles.registerContainer}>
                <Text style={styles.registerText}>Eres visitante? </Text>
                <TouchableOpacity onPress={() => console.log('Ir a registro')}>
                    <Text style={styles.registerLink}>Registrate</Text>
                </TouchableOpacity>
            </View>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F64', 
        justifyContent: 'space-around', 
        alignItems: 'center',
        paddingVertical: 40, 
    },
    headerContainer: {
        alignItems: 'center',
    },
    subtitle: {
        fontSize: 28, 
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 5,
    },
    title: {
        fontSize: 55, 
        fontWeight: 'bold',
        color: '#ffffff',
    },
    image: {
        width: 160, 
        height: 160,
    },
    footerContainer: {
        alignItems: 'center',
        width: '100%',
    },
    button: {
        backgroundColor: 'transparent', 
        paddingVertical: 15,
        width: '80%', 
        borderRadius: 30, 
        borderWidth: 1.5,
        borderColor: '#ffffff',
        alignItems: 'center', 
        marginBottom: 20,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    registerContainer: {
        flexDirection: 'row', 
        alignItems: 'center',
    },
    registerText: {
        color: '#ffffff',
        fontSize: 14,
    },
    registerLink: {
        color: '#8B93FF', 
        fontSize: 14,
        fontWeight: '600',
    },
});