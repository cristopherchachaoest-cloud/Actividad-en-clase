import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.texto}>Presiona el botón para despedirte</Text>
        <View style={styles.botonWrapper}>
          <Button
            title="Despedirme"
            color="#1b7fa3"
            onPress={() => Alert.alert('¡Hasta luego!')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3bb7dd',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tarjeta: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 16,
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  botonWrapper: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
});