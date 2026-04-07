import { StyleSheet, Text, Image, View, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{flex:1}}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.description}>
          Nossa empresa é especializada em tintas de alta qualidade para qualquer tipo de trabalho.
          Trabalhamos com cores vibrantes e o melhor custo-benefício do mercado. Garanta já a sua.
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
    padding:18,
    backgroundColor:'#1e3a8a'
  },
  
  logo:{
    backgroundColor:'#2563eb',
    padding:35,
    borderRadius:20,
    alignItems:'center',
    marginBottom:35
  },

  logoText:{
    fontSize:35,
    fontWeight:'bold'
  },

  sub:{
    color:'#e0e7ff'
  },

  description:{
    color:'#fff',
    textAlign:'center',
    marginBottom:25
  },

  button:{
    backgroundColor:'#f59e0b',
    padding:20,
    borderRadius:15,
    width:'90%',
    alignItems:'center',
    marginTop:15
  },

  buttonText:{
    color:'#fff',
    fontWeight:'bold',
    fontSize:18
  }
});