import { StyleSheet, Text, View, Image, Pressable, Alert, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

const produtos = [
  { id:1, nome:'Tinta Branca fosco', preco:120, pix:110, img:'https://via.placeholder.com/100/ffffff' },
  { id:2, nome:'Tinta Azul céu', preco:130, pix:120, img:'https://via.placeholder.com/100/0000FF' },
  { id:3, nome:'Tinta Verde vibrante', preco:125, pix:115, img:'https://via.placeholder.com/100/00FF00' },
  { id:4, nome:'Tinta Amarelo sol', preco:140, pix:130, img:'https://via.placeholder.com/100/FFFF00' },
  { id:5, nome:'Tinta Vermelha vivo', preco:150, pix:140, img:'https://via.placeholder.com/100/FF0000' },
];

export default function Produtos() {
  const [qtd, setQtd] = useState(produtos.map(()=>1));

  const adicionar = (nome) => {
    Alert.alert('Concluido', 'Produto adicionado ao carrinho');
  };

  const alterarQtd = (i, valor) => {
    const lista = [...qtd];
    lista[i] = valor < 1 ? 1 : valor;
    setQtd(lista); 
  };

  return (
    <SafeAreaView style={{flex:1}}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>Produtos</Text>

        {produtos.map((item, i) => (
          <View key={item.id} style={styles.card}>

            <Image source={{uri:item.img}} style={styles.img}/>

            <Text style={styles.nome}>{item.nome}</Text>
            <Text>Preço: R$ {item.preco}</Text>
            <Text style={{color:'green'}}>PIX: R$ {item.pix}</Text>

            <TextInput
              style={styles.input}
              keyboardType='numeric'
              value={qtd[i].toString()}
              onChangeText={(v)=>alterarQtd(i, parseInt(v))}
            />

            <Pressable style={styles.button} onPress={()=>adicionar(item.nome)}>
              <Text style={{color:'#fff'}}>Adicionar ao carrinho</Text>
            </Pressable>

          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    alignItems:'center',
    padding:10
  },
  title:{
    fontSize:22,
    fontWeight:'bold',
    marginBottom:10
  },
  card:{
    width:'95%',
    backgroundColor:'#f1f5f9',
    padding:15,
    borderRadius:10,
    marginBottom:15,
    alignItems:'center'
  },
  img:{
    width:100,
    height:100,
    marginBottom:10
  },
  nome:{
    fontWeight:'bold'
  },
  input:{
    borderWidth:1,
    width:'50%',
    textAlign:'center',
    marginTop:5
  },
  button:{
    backgroundColor:'#2563eb',
    padding:10,
    borderRadius:8,
    marginTop:10
  }
});