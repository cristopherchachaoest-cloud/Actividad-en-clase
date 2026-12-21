import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>MI PERFIL</Text>
        <Text style={styles.texto}>Nombre: Cristopher Chacha</Text>
        <Text style={styles.texto}>Curso: Segundo BGU</Text>
        <Text style={styles.texto}>Especialidad: Desarrollo de Software</Text>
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
    gap: 8,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
});