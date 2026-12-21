import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>MI AGENDA</Text>
        <Text style={styles.subtitulo}>Cristopher Chacha</Text>

        <View style={styles.menu}>
          <View style={styles.botonWrapper}>
            <Button
              title="Clases"
              color="#1b7fa3"
              onPress={() => Alert.alert('Clases', 'Aplicaciones móviles')}
            />
          </View>
          <View style={styles.botonWrapper}>
            <Button
              title="Actividades"
              color="#1b7fa3"
              onPress={() => Alert.alert('Actividades', 'Práctica de React Native')}
            />
          </View>
          <View style={styles.botonWrapper}>
            <Button
              title="Recordatorios"
              color="#1b7fa3"
              onPress={() => Alert.alert('Recordatorios', 'Acabar el deber')}
            />
          </View>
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
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  menu: {
    width: '100%',
    gap: 10,
  },
  botonWrapper: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
});