import { router } from 'expo-router';
import { Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.topSection}>
            <Image 
                source={require('../assets/images/icon_face.png')} 
                style={styles.image} 
                resizeMode="contain"
            />
        </View>
        <View style={styles.bottomSheet}>
            <Text style={styles.title}>Iniciar Sesión</Text>
            <TextInput 
                style={styles.input} 
                placeholder="Usuario" 
                placeholderTextColor="#0A0F64"
            />
            <TextInput 
                style={styles.input} 
                placeholder="Contraseña" 
                placeholderTextColor="#0A0F64"
                secureTextEntry={true} 
            />
            <TouchableOpacity style={styles.forgotPasswordContainer}>
                <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }} />
                <TouchableOpacity style={styles.button} onPress={() => router.push('/credentials')}>
                    <Text style={styles.buttonText}>Continuar</Text>
                </TouchableOpacity>
                <View style={styles.registerContainer}>
                    <Text style={styles.registerText}>Eres visitante? </Text>
                    <TouchableOpacity onPress={() => console.log('Registro')}>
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
    },
    topSection: {
        flex: 0.35, 
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: 100, 
        height: 100,
    },
    bottomSheet: {
        flex: 0.75, 
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 30, 
        borderTopRightRadius: 30,
        paddingHorizontal: 30,
        paddingTop: 50,
        paddingBottom: 40,
    },
    title: {
        fontSize: 40,
        fontWeight: '900', 
        color: '#0A0F64', 
        marginBottom: 30,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#CACACA', 
        borderRadius: 10,
        paddingVertical: 15,
        paddingHorizontal: 20,
        fontSize: 16,
        color: '#0A0F64',
        marginBottom: 15,
    },
    forgotPasswordContainer: {
        alignSelf: 'flex-start', 
    },
    forgotPasswordText: {
        color: '#1B1EEA', 
        fontSize: 14,
    },
    button: {
        backgroundColor: '#0A0F64', 
        paddingVertical: 15,
        borderRadius: 15,
        alignItems: 'center',
        width: '50%', 
        alignSelf: 'center', 
        marginBottom: 30,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    registerText: {
        color: '#000000', 
        fontSize: 14,
    },
    registerLink: {
        color: '#1B1EEA', 
        fontSize: 14,
        fontWeight: 'bold',
    },
    });