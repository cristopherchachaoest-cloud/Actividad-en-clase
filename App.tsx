import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <View>
        <Text>MI AGENDA</Text>
        <Text>Cristopher Chacha</Text>
        <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Aplicaciones moviles')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Practica de React Native')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Acabar el deber')} />
      </View>
    </View>
  );
}