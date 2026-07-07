import { router } from 'expo-router';
import { useState } from 'react';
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
// 👇 Nueva importación del Picker
import { Picker } from '@react-native-picker/picker';

import api from '@/lib/api';

const VEHICLE_CLASSES = ['Auto', 'Moto', 'Camioneta', 'Camion'] as const;
const VEHICLE_TYPES = ['Particular', 'Comercial'] as const;

type VehicleClass = (typeof VEHICLE_CLASSES)[number];
type VehicleType = (typeof VEHICLE_TYPES)[number];

export interface VehiclePayload {
  plate: string;
  last_plate: string;
  brand: string;
  vehicle_class: VehicleClass;
  type: VehicleType;
  manufacture_year: string;
  model: string;
  engine: string;
  primary_color: string;
  secondary_color: string;
  chassis: string;
}

export default function RegisterVehicleScreen() {
  const [plate, setPlate] = useState('');
  const [lastPlate, setLastPlate] = useState('');
  const [brand, setBrand] = useState('');
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('Auto');
  const [type, setType] = useState<VehicleType>('Particular');
  const [manufactureYear, setManufactureYear] = useState('');
  const [model, setModel] = useState('');
  const [engine, setEngine] = useState('');
  const [primaryColor, setPrimaryColor] = useState('');
  const [secondaryColor, setSecondaryColor] = useState('');
  const [chassis, setChassis] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    // ... (Lógica de registro intacta)
    const payload: VehiclePayload = {
      plate: plate.trim().toUpperCase(),
      last_plate: lastPlate.trim().toUpperCase(),
      brand: brand.trim(),
      vehicle_class: vehicleClass,
      type,
      manufacture_year: manufactureYear.trim(),
      model: model.trim(),
      engine: engine.trim(),
      primary_color: primaryColor.trim(),
      secondary_color: secondaryColor.trim(),
      chassis: chassis.trim(),
    };

    if (!payload.plate || !payload.brand || !payload.model || !payload.chassis) {
      setErrorMessage('Completa todos los campos requeridos.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      await api.post('/vehiculos/registro', payload);
      router.back();
    } catch (error: any) {
      if (error?.response?.status === 400) {
        const backendMessage = error?.response?.data?.detail ?? error?.response?.data?.message ?? 'La placa o el chasis ya están registrados.';
        setErrorMessage(String(backendMessage));
      } else {
        setErrorMessage('No se pudo completar el registro del vehículo.');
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
            {/* Sección Superior */}
            <View style={styles.topSection}>
              <Image
                source={require('../assets/images/icon_face.png')}
                style={styles.image}
                resizeMode="contain"
              />
            </View>

            {/* Tarjeta Blanca (bottomSheet) */}
            <View style={styles.bottomSheet}>
              <Text style={styles.title}>Registrar vehículo</Text>

              <TextInput style={styles.input} placeholder="Placa" placeholderTextColor="#0A0F64" autoCapitalize="characters" value={plate} onChangeText={setPlate} />
              <TextInput style={styles.input} placeholder="Placa anterior (opcional)" placeholderTextColor="#0A0F64" autoCapitalize="characters" value={lastPlate} onChangeText={setLastPlate} />
              <TextInput style={styles.input} placeholder="Marca" placeholderTextColor="#0A0F64" value={brand} onChangeText={setBrand} />

              {/* 👇 NUEVO: Selector Desplegable para Clase de Vehículo */}
              <Text style={styles.label}>Clase de vehículo</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={vehicleClass}
                  onValueChange={(itemValue) => setVehicleClass(itemValue as VehicleClass)}
                  style={styles.picker}
                  dropdownIconColor="#0A0F64"
                >
                  {VEHICLE_CLASSES.map((option) => (
                    <Picker.Item key={option} label={option} value={option} color="#0A0F64" />
                  ))}
                </Picker>
              </View>

              {/* 👇 NUEVO: Selector Desplegable para Tipo de Uso */}
              <Text style={styles.label}>Tipo de uso</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={type}
                  onValueChange={(itemValue) => setType(itemValue as VehicleType)}
                  style={styles.picker}
                  dropdownIconColor="#0A0F64"
                >
                  {VEHICLE_TYPES.map((option) => (
                    <Picker.Item key={option} label={option} value={option} color="#0A0F64" />
                  ))}
                </Picker>
              </View>

              <TextInput style={styles.input} placeholder="Año de fabricación" placeholderTextColor="#0A0F64" keyboardType="numeric" value={manufactureYear} onChangeText={setManufactureYear} />
              <TextInput style={styles.input} placeholder="Modelo" placeholderTextColor="#0A0F64" value={model} onChangeText={setModel} />
              <TextInput style={styles.input} placeholder="Motor" placeholderTextColor="#0A0F64" value={engine} onChangeText={setEngine} />
              <TextInput style={styles.input} placeholder="Color primario" placeholderTextColor="#0A0F64" value={primaryColor} onChangeText={setPrimaryColor} />
              <TextInput style={styles.input} placeholder="Color secundario (opcional)" placeholderTextColor="#0A0F64" value={secondaryColor} onChangeText={setSecondaryColor} />
              <TextInput style={styles.input} placeholder="Chasis" placeholderTextColor="#0A0F64" autoCapitalize="characters" value={chassis} onChangeText={setChassis} />

              {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
              
              <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? 'Registrando...' : 'Registrar vehículo'}</Text>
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
    minHeight: 200, // flex por altura mínima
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
    fontSize: 32,
    fontWeight: '900',
    color: '#0A0F64',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    color: '#0A0F64',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
    marginLeft: 4,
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
  pickerContainer: {
    backgroundColor: '#CACACA',
    borderRadius: 10,
    marginBottom: 10,
    overflow: 'hidden',
  },
  picker: {
    height: 55, 
    width: '100%',
    color: '#0A0F64',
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
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});