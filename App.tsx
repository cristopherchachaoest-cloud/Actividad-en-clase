import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Bienvenidos a mi app</Text>
      <Text style={styles.texto}>Estoy aprendiendo React Native</Text>
    </View>
  );
}const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#3bb7ddab',
    justifyContent: 'center',
    alignItems: 'center',
  },
    texto: {
    color: '#FFFFFF',
    fontFamily: 'Helvetica',
  },
});