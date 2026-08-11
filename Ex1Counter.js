import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// ========== ใบงาน ข้อ 1: Counter (number) ==========
const  Ex1Counter = ({navigation}) => {
 // ===== STATE เติมเอง() =====
 // (1) ประกาศ state ชื่อ count ชนิดตัวเลข ค่าเริ่มต้น 0 ได้ทั้ง( count และ setCount)
const [count, setCount] = useState(0);

 return (
 <View style={s.container}>
 <Text style={s.number}>{count}</Text>
 <View style={s.row}>
 <TouchableOpacity style={s.btn} onPress={() => setCount(count - 1)}>
 <Text style={s.btnText}>− ลด</Text>
 </TouchableOpacity>
 <TouchableOpacity style={[s.btn, s.primary]} onPress={() => setCount(count + 1)}>
 <Text style={s.btnText}>+ เพิ่ม</Text>
 </TouchableOpacity>
 </View>
 <TouchableOpacity style={[s.btn, s.ghost]} onPress={() => setCount(0)}>
 <Text style={s.btnTextGhost}>รีเซ็ต</Text>
 </TouchableOpacity>
 <TouchableOpacity
  style={[s.btn, s.primary]}
  onPress={() => navigation.navigate('Ex2')}
>
  <Text style={s.btnText}>ไป Ex2</Text>
</TouchableOpacity>

 <TouchableOpacity
  style={[s.btn, s.primary]}
  onPress={() => navigation.navigate('Ex3')}
  >
<Text style={s.btnText}>ไป Ex3</Text>
</TouchableOpacity>

 <TouchableOpacity
  style={[s.btn, s.primary]}
  onPress={() => navigation.navigate('Ex4')}
  >
<Text style={s.btnText}>ไป Ex4</Text>
</TouchableOpacity>

 <TouchableOpacity
  style={[s.btn, s.primary]}
  onPress={() => navigation.navigate('Ex5')}
  >
<Text style={s.btnText}>ไป Ex5</Text>
</TouchableOpacity>
 <TouchableOpacity
  style={[s.btn, s.primary]}
  onPress={() => navigation.navigate('Ex6')}
  >
<Text style={s.btnText}>ไป Ex6</Text>
</TouchableOpacity>

 <TouchableOpacity
  style={[s.btn, s.primary]}
  onPress={() => navigation.navigate('Ex7')}
  >
<Text style={s.btnText}>ไป Ex7</Text>
</TouchableOpacity>

 <TouchableOpacity
  style={[s.btn, s.primary]}
  onPress={() => navigation.navigate('Ex8')}
  >
<Text style={s.btnText}>ไป Ex8</Text>
</TouchableOpacity>
 </View>
 );
 }

 // ===== STYLE เติมเอง() =====
 const s = StyleSheet.create({
 container: { 
    padding :20, 
    justifyContent: 'center' ,
    alignItems: 'center',gap :14 , },
 number: { 
    fontSize:72, 
    fontWeight: '800', 
    color: '#61dafb', 
    marginBottom : 20 },
row: {
  flexDirection: 'row',
  gap: 12,
},
 btn: { backgroundColor: '#21262d', borderWidth: 1, borderColor:'#30363d', paddingVertical: 12,
paddingHorizontal:24,borderRadius: 10, width: 110, alignItems: 'center' },
 primary: { backgroundColor: '#238636', borderColor:'#238636' },
 ghost: { backgroundColor :'transparent'},
 btnText: {color:'#c9d1d9',fontSize: 16, fontWeight:'600'  },
 btnTextGhost:{ color:'#8b949e',fontSize: 16, fontWeight: '600' },
 });
 export default Ex1Counter