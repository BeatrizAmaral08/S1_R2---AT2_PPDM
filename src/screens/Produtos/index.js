import { StyleSheet, Text, View, Image, Pressable, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

const produtos = [
  { id:1, nome:'Tinta Branca fosco', preco:120, img:'https://i.pinimg.com/736x/8e/68/de/8e68dede618875f9f7cc01827d19e4bb.jpg' },
  { id:2, nome:'Tinta Azul céu', preco:130, img:'https://i.pinimg.com/736x/bc/32/22/bc3222ae00cf8d73e92a6fd0ffbe9271.jpg' },
  { id:3, nome:'Tinta Verde vibrante', preco:125, img:'https://i.pinimg.com/736x/7c/1d/66/7c1d6694549c8466c6d99f75099dc3c2.jpg' },
  { id:4, nome:'Tinta Amarelo sol', preco:140, img:'https://i.pinimg.com/736x/8f/7b/c4/8f7bc43fa364fd85f5910aeaf2137ee3.jpg' },
  { id:5, nome:'Tinta Vermelha vivo', preco:150, img:'https://i.pinimg.com/736x/d9/b7/ae/d9b7ae7bb977062852489159c41f47d0.jpg' },
];

export default function Produtos() {
  const [qtd, setQtd] = useState(produtos.map(()=>1));

  const adicionar = (nome) => {
    Alert.alert('Concluído', `Produto "${nome}" adicionado ao carrinho`);
  };

  const alterarQtd = (i, valor) => {
    const lista = [...qtd];
    lista[i] = valor < 1 ? 1 : valor; // Nunca deve ser menor que 1
    setQtd(lista);
  };
 // adiciona os botões de + e - e calcula automaticamente o valor de acordor com a quantidade de produtos
  return (
    <SafeAreaView style={{flex:1}}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Produtos</Text>

        {produtos.map((item, i) => (
          <View key={item.id} style={styles.card}>
            <Image source={{uri:item.img}} style={styles.img}/>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>Preço unitário: R$ {item.preco}</Text>
            <Text style={{marginVertical:5, fontWeight:'bold'}}>Total: R$ {item.preco * qtd[i]}</Text> 

            <View style={styles.quantidadeContainer}>
              <Pressable
                style={styles.qtdButton}
                onPress={() => alterarQtd(i, qtd[i] - 1)}
              >
                <Text style={styles.qtdText}>-</Text>
              </Pressable>

              <Text style={styles.qtdDisplay}>{qtd[i]}</Text>

              <Pressable
                style={styles.qtdButton}
                onPress={() => alterarQtd(i, qtd[i] + 1)}
              >
                <Text style={styles.qtdText}>+</Text>
              </Pressable>
            </View>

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
    padding:20
  },

  title:{
    fontSize:25,
    fontWeight:'bold',
    marginBottom:15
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
    marginBottom:15
  },

  nome:{
    fontWeight:'bold',
    marginBottom:10
  },

  quantidadeContainer:{
    flexDirection:'row',
    alignItems:'center',
    marginVertical:10
  },

  qtdButton:{
    backgroundColor:'#2563eb',
    paddingHorizontal:20,
    paddingVertical:8,
    borderRadius:10
  },

  qtdText:{
    color:'#fff',
    fontSize:15,
    fontWeight:'bold'
  },

  qtdDisplay:{
    marginHorizontal:10,
    fontSize:20,
    minWidth:20,
    textAlign:'center'
  },

  button:{
    backgroundColor:'#2563eb',
    padding:20,
    borderRadius:20,
    marginTop:15
  }
});