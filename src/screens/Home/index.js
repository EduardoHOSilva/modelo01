import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {FontAwesome, AntDesing} from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Home() {

  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <Text style={{ fontWeight: 'bold', fontSize: 20 }}>The Watchful Eye</Text>

      <Image source={require('../../assets/icon.png')} style={styles.logo}/>

      <FontAwesome name='home' size={32} color="blue"></FontAwesome>

      <AntDesing.Button name= 'home'></AntDesing.Button>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Produtos')}>
        <Text style={styles.buttonText}>Ver Produtos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Contato')}>
        <Text style={styles.buttonText}>Contato</Text>
      </TouchableOpacity>
    </SafeAreaView>
 );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 15,
  },

  description: {
    textAlign: 'center',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    width: '80%',
    marginTop: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});