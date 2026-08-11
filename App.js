import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert} from 'react-native';
import { useState,useEffect } from 'react';
import { QUOTES } from './src/data';
import { colors ,TOP_INSET} from './src/theme';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

export default function App() {
  const [openAt, setopenAt] = useState('')
  const [quote, setQuote] = useState('')

  const [count, setCount] = useState('0')
  
  //useEffect (()) =>{}, [] ทำงานครั้งแรกครั้งเดียว

  useEffect (() => {
    console.log('App ถูกเปิด รันแค่ครั้งเดียว')
    const currentHour = (new Date().getHours())
    let greetingText = '';
    if(currentHour < 12){
      greetingText = 'สวัสดีตอนเช้า ☀️';
    }else if (currentHour < 17) {
      greetingText = 'สวัสดีตอนบ่าย 🍵';
    }else{
      greetingText = 'สวัสดีตอนค่ำ 🌙';
    }
    Alert.alert('Greeting', greetingText)
    setopenAt(new Date().toLocaleTimeString('th-TH'))
    setQuote(QUOTES[Math.floor(Math.random()*QUOTES.length)])
    console.log('quote')
}, [])

  const liveRandom = Math.floor(Math.random()*100)

  return (
    <View style={styles.root}>
      <View style={[styles.header, {paddingTop: TOP_INSET +10}]}></View>
      <ExpoStatusBar style='light' />
      <Text style = {styles.title}> Demo useEffect</Text>

    <View style={styles.container}>
      <View style={[styles.card,styles.stable]}> 
        <Text style={styles.cardHead}> ทำงานแค่ครั้งแรก</Text>
        <Text style={styles.row}>เปิดหน้านี้เมื่อ : <Text style={styles.val}>{openAt || '...'}</Text></Text>
        <Text style={styles.row}> Quote for today</Text>
        <Text style={styles.quote}>{quote? quote: '...'}</Text>
        <Text style={styles.note}>Clck Re-render แล้วสองค่านี้จะไม่เปลี่ยน</Text>
      </View>

        <View style={[styles.card,styles.live]}> 
        <Text style={styles.cardHead}> คำนวณและเรนเดอร์ใหม่ทุกครั้ง</Text>
        <Text style={styles.row}>เลขสุ่ม : <Text style={styles.val}>{liveRandom}</Text></Text>
        <Text style={styles.note}>Clck Re-render แล้วสองค่านี้จะเปลี่ยนทุกครั้ง</Text>
        <Text style={styles.count}> จำนวนครั้งที่ re-render : {count} </Text>
        <TouchableOpacity style={styles.btn} onPress={() => setCount (count + 1)}>
          <Text style ={styles.btnText}> กดเพื่อ Re-render</Text>
        </TouchableOpacity>
      </View>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root:{flex:1,backgroundColor:colors.bg},
  header:{paddingHorizontal:16,paddingVertical:14, borderBottomWidth:1,borderColor:colors.border,backgroundColor:colors.surface},
  container: {flex: 1,padding: 20,gap: 16},
  card: {borderWidth: 1,borderRadius: 12,padding: 16,gap: 6,backgroundColor: colors.surface},
  stable: { borderColor: colors.green },
  live: {borderColor: colors.amber},
  cardHead: { color: colors.cyan,fontSize: 15,fontWeight: '700',marginTop: 2},
  row: { color: colors.text,fontSize: 16},
  val: {fontWeight: '700',color: colors.text},
  quote: {color: colors.amber,fontSize: 18,fontWeight: '600',marginTop: 2},
  note: {color: colors.muted, fontSize: 13, marginTop: 4},
  count: { color: colors.text,fontSize: 16,textAlign: 'center',marginTop: 6},
  btn: { backgroundColor: colors.green, paddingVertical: 13, borderRadius: 10, alignItems: 'center'},
  btnText: {color: '#fff', fontSize: 16,fontWeight: '700'},
  hint: { color: colors.muted, fontSize: 13, textAlign: 'center',marginTop: 4}
});
