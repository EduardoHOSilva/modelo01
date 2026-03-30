import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import Foundation from '@expo/vector-icons/Foundation';
import Fontisto from '@expo/vector-icons/Fontisto';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Contato() {

  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.title}>Entre em contato conosco!</Text>

      <View style={styles.item}>
        <Foundation name="telephone" size={24} color="#2563eb" />
        <Text style={styles.texto}> (11) 1234-5678</Text>
      </View>

      <View style={styles.item}>
        <Fontisto name="whatsapp" size={24} color="green" />
        <Text style={styles.texto}> (11) 91234-5678</Text>
      </View>

      <View style={styles.item}>
        <MaterialCommunityIcons name="map-marker-outline" size={24} color="red" />
        <Text style={styles.texto}> Rua Exemplo, 123 - São Paulo, SP</Text>
      </View>

      <View style={styles.item}>
        <FontAwesome name="building-o" size={24} color="black" />
        <Text style={styles.texto}> CNPJ: 12.345.678/0001-90</Text>
      </View>

      <View style={styles.item}>
        <AntDesign name="discord" size={24} color="#5865F2" />
        <Text style={styles.texto}> TheWatchfulEye#1234</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#1e3a8a'
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10
  },
  texto: {
    fontSize: 18
  }
});