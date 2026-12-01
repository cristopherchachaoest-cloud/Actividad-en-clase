import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <View>
        <Text>Nombre Institucion: Unidad Educativa Técnico Salesiano</Text>
        <Text>¡Bienvenido al reto 1 y ejercicio 5!</Text>
        <Button title="Ofertea Academica"
        onPress={() => Alert.alert('Oferta academica', 'Informatica')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', '7:00 am-1:25pm')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Contacto', '0999684091')} />
      </View>
    </View>
  );
}