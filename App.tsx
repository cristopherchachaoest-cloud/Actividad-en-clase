import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>EDUAPP</Text>
        <Text style={styles.subtitulo}>Menú principal</Text>

        <View style={styles.menu}>
          <View style={styles.botonWrapper}>
            <Button
              title="Mis cursos"
              color="#1b7fa3"
              onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
            />
          </View>
          <View style={styles.botonWrapper}>
            <Button
              title="Tareas"
              color="#1b7fa3"
              onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
            />
          </View>
          <View style={styles.botonWrapper}>
            <Button
              title="Perfil"
              color="#1b7fa3"
              onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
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