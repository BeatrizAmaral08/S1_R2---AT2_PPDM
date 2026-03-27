import { StyleSheet, Text, View, Pressable, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{flex:5}}>
      <ScrollView contentContainerStyle={styles.container}>

        <View style={styles.logo}>
          
          <Image 
        
  source={{ uri: 'https://i.pinimg.com/736x/d5/bf/d5/d5bfd5d133f90242b4fbcec75e984c53.jpg' }} 
  style={styles.logoImg} 
/>
        </View>

        <Text style={styles.description}>
          Nossa empresa é especializada em tintas de alta qualidade para todos os trabalhos.
          Trabalhamos com cores vibrantes e o melhor custo-benefício do mercado.
        </Text>

        <Pressable style={styles.button} onPress={() => navigation.navigate('Produtos')}>
          <Text style={styles.buttonText}>Ver Produtos</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => navigation.navigate('Contato')}>
          <Text style={styles.buttonText}>Entre em contato</Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flexGrow:1,
    alignItems:'center',
    justifyContent:'center',
    padding:17,
    backgroundColor:'#1e3a8a'
  },
  logo:{
    backgroundColor:'#2563eb',
    padding:30,
    borderRadius:15,
    alignItems:'center',
    marginBottom:30
  },
  logoImg:{
    width:130,
    height:130,
    resizeMode:'contain',
    marginVertical:10
  },
  sub:{
    color:'#e0e7ff',
    textAlign:'center'
  },
  description:{
    color:'#fff',
    textAlign:'center',
    marginBottom:18
  },
  button:{
    backgroundColor:'#f59e0b',
    padding:18,
    borderRadius:10,
    width:'90%',
    alignItems:'center',
    marginTop:10
  },
  buttonText:{
    color:'#fff',
    fontWeight:'bold',
    fontSize:18
  }
});