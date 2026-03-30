import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, Scrollview } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Produtos() {

  const navigation = useNavigation();

  const [qtd1, setQtd1] = useState(1);

  const adicionarCarrinho = () => {
    Alert.alert("Sucesso", `Produto adicionado (${qtd1}) ao carrinho`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.card}>
        
        <Image source={require('../../assets/favicon.png')} style={styles.img} />

        <Text style={styles.nome}>Mouse Gamer</Text>
        <Text>R$ 120</Text>
        <Text style={styles.pix}>PIX: R$ 100</Text>

        <View style={styles.qtd}>
          <TouchableOpacity onPress={() => setQtd1(Math.max(1, qtd1 - 1))}>
            <Text style={styles.btn}>-</Text>
          </TouchableOpacity>

          <Text>{qtd1}</Text>

          <TouchableOpacity onPress={() => setQtd1(qtd1 + 1)}>
            <Text style={styles.btn}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.botao} onPress={adicionarCarrinho}>
          <Text style={styles.botaoTexto}>Adicionar</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  img: {
    width: 80,
    height: 80,
    alignSelf: 'center',
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 5,
  },

  pix: {
    color: 'green',
    fontWeight: 'bold',
  },

  qtd: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    alignItems: 'center'
  },

  btn: {
    fontSize: 20,
    backgroundColor: '#ddd',
    paddingHorizontal: 10,
    borderRadius: 5,
  },

  botao: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 8,
  },

  botaoTexto: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  }
});
