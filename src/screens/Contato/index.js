import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, Entypo } from '@expo/vector-icons';

export default function Contato() {
  return (
    <SafeAreaView style={{flex:1, padding:20}}>

      <Text style={styles.title}>Contato - RainbowTintas</Text>

      <View style={styles.item}>
        <FontAwesome name="phone" size={24} color="green"/>
        <Text style={styles.text}>(19) 99999-8888</Text>
      </View>

      <View style={styles.item}>
        <FontAwesome name="whatsapp" size={24} color="green"/>
        <Text style={styles.text}>WhatsApp: (19) 99999-8888</Text>
      </View>

      <View style={styles.item}>
        <Entypo name="location-pin" size={24} color="red"/>
        <Text style={styles.text}>Rua do Centro, 123 - São Paulo</Text>
      </View>

      <View style={styles.item}>
        <FontAwesome name="id-card" size={24} color="blue"/>
        <Text style={styles.text}>CNPJ: 12.345.678/0001-99</Text>
      </View>

      <View style={styles.item}>
        <FontAwesome name="envelope" size={24} color="orange"/>
        <Text style={styles.text}>contato@rainbowtintas.com</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title:{
    fontSize:22,
    fontWeight:'bold',
    marginBottom:20
  },
  item:{
    flexDirection:'row',
    alignItems:'center',
    marginBottom:15
  },
  text:{
    marginLeft:10,
    fontSize:16
  }
});