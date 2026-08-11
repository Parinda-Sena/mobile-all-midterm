import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

// ========== ใบงาน ข้อ 2: Name Input (string) ==========
const  Ex2Name = ({navigation}) => {
// ===== STATE เติมเอง() =====
// (1) ประกาศ state ชื่อ name ชนิดข้อความ ค่าเริ่มต้นเป็นสตริงว่าง ''
const [Name, setName ]= useState('');

 return (
    <View style={s.container}>
<Text style={s.label}>ชื่อของคุณ</Text>
 <TextInput
 style={s.input}
 placeholder="พิมพ์ชื่อที่นี่..."
 placeholderTextColor="#6e7681"
 value={Name}
 onChangeText={(text) => setName(text)}
 />
 <View style={s.preview}>
<Text style={s.greet}> สวัสดี {Name || '...'} ครับ </Text>
 <Text style={s.meta}> จำนวนตัวอักษร: {Name.length} </Text>
 </View>
 </View>
 );
 }

 // ===== STYLE เติมเอง() =====
 const s = StyleSheet.create({
 container: { 
     padding :20, /* ระยะขอบใน */
     gap :8  }, /*  เว้นช่องระหว่างลูก */
 label: { 
    color:'#8b949e', /*สี*/
    fontSize: 14, /*ขนาดตัวอักษร*/
    marginBottom: 4 },/*เว้นล่าง*/
 input: { 
    borderWidth: 1, /*เส้นขอบ*/
    borderColor:'#30363d', /*สีเส้นขอบ*/
    backgroundColor: '#161b22',  /*พื้นหลัง*/
    color :'#c9d1d9', /*สีตัวอักษร*/
    padding: 14, /*ขอบใน*/
    borderRadius: 10, /*มุมโค้ง*/
    fontSize: 16 }, /*ขนาด*/
 preview: { 
    marginTop: 16,   /* เว้นบน*/
    backgroundColor:'#161b22',  /*พื้นหลัง*/
    borderRadius:10,  /*มุมโค้ง*/
    padding: 16,  /*ขอบใน*/
    borderWidth: 1,  /*เส้นขอบ*/
    borderColor: '#30363d'}, /*สี*/
 greet: { 
    color:'#61dafb', /*สี*/
    fontSize: 20,  /*ขนาด*/
    fontWeight: '700' }, /*ตัวหนา*/
 meta: {
    color:'#8b949e', /*สี*/
    fontSize :14,  /*ขนาด*/
    marginTop: 6  }, /* เว้นบน*/
 });
  export default Ex2Name