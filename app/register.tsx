import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import api from '@/lib/api';
import { getPendingRegistration, RegisterPayload, setPendingRegistration } from '@/lib/pending-registration';

const DNI_TYPES: RegisterPayload['dni_type'][] = ['CÉDULA', 'PASAPORTE'];

export default function RegisterScreen() {
  // ... (Tu lógica de estados y funciones handleRegister se mantienen exactamente igual aquí)
  const pendingRegistration = getPendingRegistration();
  const [firstNames, setFirstNames] = useState('');
  const [lastNames, setLastNames] = useState('');
  const [dniType, setDniType] = useState<RegisterPayload['dni_type']>('CEDULA');
  const [dni, setDni] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [fingerprintCode, setFingerprintCode] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!pendingRegistration) return;
    setFirstNames(pendingRegistration.payload.first_names);
    setLastNames(pendingRegistration.payload.last_names);
    setDniType(pendingRegistration.payload.dni_type);
    setDni(pendingRegistration.payload.dni);
    setPhone(pendingRegistration.payload.phone);
    setEmail(pendingRegistration.payload.email);
    setFingerprintCode(pendingRegistration.payload.fingerprint_code);
    setPassword(pendingRegistration.payload.password);
  }, [pendingRegistration]);

  const handleRegister = async () => {
    // ... (Tu lógica original intacta)
    const payload: RegisterPayload = {
      first_names: firstNames.trim(),
      last_names: lastNames.trim(),
      dni_type: dniType,
      dni: dni.trim(),
      phone: phone.trim(),
      email: email.trim(),
      fingerprint_code: fingerprintCode.trim(),
      password,
    };

    if (!payload.first_names || !payload.last_names || !payload.dni || !payload.phone || !payload.email || !payload.password) {
      setErrorMessage('Completa todos los campos requeridos.');
      return;
    }
    if (payload.password.length < 8) {
      setErrorMessage('La contraseña debe tener mínimo 8 caracteres.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const response = await api.post('/visitantes/registro', payload);
      const personId = String(response.data.person_id);
      setPendingRegistration({ personId, payload });
      router.push('/register-face');
    } catch (error: any) {
      if (error?.response?.status === 400) {
        const backendMessage = error?.response?.data?.detail ?? error?.response?.data?.message ?? 'El dni o el email ya están registrados.';
        setErrorMessage(String(backendMessage));
      } else {
        setErrorMessage('No se pudo completar el registro.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView 
            keyboardShouldPersistTaps="handled" 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.topSection}>
              <Image
                source={require('../assets/images/icon_face.png')}
                style={styles.image}
                resizeMode="contain"
              />
            </View>

            <View style={styles.bottomSheet}>
              <Text style={styles.title}>Registrate</Text>

              <TextInput style={styles.input} placeholder="Nombres" placeholderTextColor="#0A0F64" value={firstNames} onChangeText={setFirstNames} />
              <TextInput style={styles.input} placeholder="Apellidos" placeholderTextColor="#0A0F64" value={lastNames} onChangeText={setLastNames} />
              
              <View style={styles.selectorRow}>
                {DNI_TYPES.map((option) => (
                  <TouchableOpacity key={option} style={[styles.selectorOption, dniType === option && styles.selectorOptionActive]} onPress={() => setDniType(option)}>
                    <Text style={[styles.selectorText, dniType === option && styles.selectorTextActive]}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TextInput style={styles.input} placeholder="Documento" placeholderTextColor="#0A0F64" value={dni} onChangeText={setDni} />
              <TextInput style={styles.input} placeholder="Teléfono" placeholderTextColor="#0A0F64" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
              <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#0A0F64" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
              <TextInput style={styles.input} placeholder="Código de huella (opcional)" placeholderTextColor="#0A0F64" value={fingerprintCode} onChangeText={setFingerprintCode} />
              <TextInput style={styles.input} placeholder="Contraseña" placeholderTextColor="#0A0F64" secureTextEntry={true} value={password} onChangeText={setPassword} />
              
              {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
              
              <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? 'Registrando...' : 'Registrarse'}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A0F64', 
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  topSection: {
    minHeight: 200, 
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  image: {
    width: 100,
    height: 100,
  },
  bottomSheet: {
    flex: 1, 
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 30,
    paddingTop: 35,
    paddingBottom: 40,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: '#0A0F64',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#CACACA',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#0A0F64',
    marginBottom: 12,
  },
  selectorRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  selectorOption: {
    flex: 1,
    backgroundColor: '#CACACA',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  selectorOptionActive: {
    backgroundColor: '#0A0F64',
  },
  selectorText: {
    color: '#0A0F64',
    fontSize: 14,
    fontWeight: '700',
  },
  selectorTextActive: {
    color: '#ffffff',
  },
  errorText: {
    color: '#A41818',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#0A0F64',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    width: '55%',
    alignSelf: 'center',
    marginTop: 30, 
    marginBottom: 20,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});