import { useState } from 'react';
 import { View, Text, Switch, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

 // ========== ใบงาน ข้อ 3: Toggle (boolean) ==========
const  Ex3Toggle = ({navigation}) => {
 // ===== STATE เติมเอง() =====
 // (1) ประกาศ state ชื่อ isDark คุมโหมดมืด ค่าเริ่มต้น true
 const [isDark,setIsDark] = useState(true);

 // (2) ประกาศ state ชื่อ showSecret คุมการซ่อนแสดงคําตอบ/ ค่าเริ่มต้น false
 const [showSecret,setshowSecret] = useState(false);

 // (3) ตัวแปรช่วย bg: ถ้า isDark เป็นจริงใช้ '#0d1117' ไม่งั้น '#ffffff'
 const bg = isDark ? '#0d1117' : '#ffffff';
 // (4) ตัวแปรช่วย fg: ถ้า isDark เป็นจริงใช้ '#c9d1d9' ไม่งั้น '#111111'
 const fg = isDark ? '#c9d1d9' : '#111111';

 return (
 <ScrollView contentContainerStyle={[s.container, { backgroundColor: bg }]}>
 <View style={s.row}>
 <Text style={[s.text, { color: fg }]}> โหมดมืด (Dark Mode) </Text>
 <Switch value={isDark} onValueChange={(value)=> setIsDark(value)} />
 </View>


 <TouchableOpacity style={s.btn} onPress={() => setshowSecret(!showSecret)}>
 <Text style={s.btnText}>{showSecret ? 'ซ่อนคําตอบ' : 'แสดงคําตอบ'}</Text>
 </TouchableOpacity>


{showSecret&& (
 <Text style={[s.secret, { color: fg }]}> คําตอบของทุกสรรพสิ่งคือ42</Text>
 )}
 </ScrollView>
 );
 }

 // ===== STYLE เติมเอง() =====
 const s = StyleSheet.create({
    container: {
        padding : 20, /*ระยะขอบใน */
        gap : 18, /*เว้นช่องระหว่างลูก */
        flexGrow: 1 }, /*ยืดเต็มพื้นที่ */
 row: { 
   flexDirection: 'row', /* เรียงแนวนอน */
   justifyContent: 'space-between',/* ดันชิดสองฝั่งซ้ายขวา*/ 
   alignItems: 'center'}, /*จัดกึ่งกลางแนวตั้ง */
 text: { fontSize :16}, /*ขนาดตัวอัหษร*/
 btn: { 
    backgroundColor:'#238636', /* พื้นสีเขียว */
    paddingVertical : 12, /*ขอบในบนล่าง− */
    borderRadius: 10, /*มุมโค้ง*/
    alignItems : 'center' },/*จัดกลางแนวนอน */
 btnText: { 
    color: '#ffff',/* สีขาว*/
    fontSize : 16, /*ขนาด  */
    fontWeight :'600'  },/*ตัวหนา */
 secret: {
    fontSize :18, /* ขนาด*/ 
    fontWeight :'700' ,/*ตัวหนา*/
    textAlign: 'center,', /*จัดข้อความกึ่งกลาง*/ 
    marginTop : 4 }, /*เว้นบน*/
 });
   export default Ex3Toggle