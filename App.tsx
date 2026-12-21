import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>
          Nombre Institución: Unidad Educativa Técnico Salesiano
        </Text>
        <Text style={styles.subtitulo}>
          ¡Bienvenido al reto 1 y ejercicio 5!
        </Text>

        <View style={styles.menu}>
          <View style={styles.botonWrapper}>
            <Button
              title="Oferta Académica"
              color="#1b7fa3"
              onPress={() => Alert.alert('Oferta académica', 'Informática')}
            />
          </View>
          <View style={styles.botonWrapper}>
            <Button
              title="Horarios"
              color="#1b7fa3"
              onPress={() => Alert.alert('Horarios', '7:00 am - 1:25 pm')}
            />
          </View>
          <View style={styles.botonWrapper}>
            <Button
              title="Contacto"
              color="#1b7fa3"
              onPress={() => Alert.alert('Contacto', '0999684091')}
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
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 6,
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