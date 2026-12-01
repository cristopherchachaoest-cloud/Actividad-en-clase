import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para despedirte</Text>
      <Button
        title="Despedirme"
        onPress={() => Alert.alert('¡Hasta luego!')}
      />
    </View>
  );
}
