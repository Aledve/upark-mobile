import { router } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

import { saveAccessToken } from '@/lib/auth-storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  /*
  const handleLogin = async () => {
    setLoading(true);
    setErrorMessage('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (email === 'admin' && password === '123456') {
        await saveAccessToken('fake_jwt_token_12345'); 
        router.push('/(tabs)');
      } else if (email === 'nuevo' && password === '123456') {
        router.push('/credentials');
      } else {
        setErrorMessage('Credenciales inválidas (Usa admin@test.com y 123456)');
      }
    } catch (error: any) {
      setErrorMessage('No se pudo iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };
  */

  const handleLogin = async () => {
    setLoading(true);
    setErrorMessage('');

    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const { access_token, must_change_password } = response.data;

      if (access_token) {
        await saveAccessToken(access_token);
      }

      if (must_change_password) {
        router.push('/credentials');
        return;
      }

      router.push('/(tabs)');
    } catch (error: any) {
      if (error?.response?.status === 401) {
        setErrorMessage('credenciales inválidas');
      } else {
        setErrorMessage('No se pudo iniciar sesión.');
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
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
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#0A0F64"
                secureTextEntry={true}
                value={password}
                onChangeText={setPassword}
            />
            <TouchableOpacity style={styles.forgotPasswordContainer}>
                <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            <View style={{ flex: 1 }} />
                <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                    {loading ? <ActivityIndicator color="#ffffff" /> : <Text style={styles.buttonText}>Continuar</Text>}
                </TouchableOpacity>
                <View style={styles.registerContainer}>
                    <Text style={styles.registerText}>Eres visitante? </Text>
                    <TouchableOpacity onPress={() => router.push('/register')}>
                        <Text style={styles.registerLink}>Registrate</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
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
    errorText: {
        color: '#A41818',
        fontSize: 14,
        marginTop: 12,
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
        marginBottom: 30,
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