import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// ========== ใบงาน ข้อ 7: Lazy Initial State ==========
function expensiveInit() {
  console.log('คำนวณค่าเริ่มต้น... ควรเห็นครั้งเดียว()');
  let sum = 0;
  for (let i = 0; i < 1000000; i++) sum += i;
  return sum;
}

const Ex7Lazy = ({ navigation }) => {
  // ===== STATE =====
  const [total] = useState(() => expensiveInit());
  const [renders, setRenders] = useState(0);

  return (
    <View style={s.container}>
      <Text style={s.label}>ผลรวม 0..999999</Text>

      <Text style={s.value}>{total.toLocaleString()}</Text>

      <Text style={s.renderLabel}>
        จำนวนครั้งที่ re-render: {renders}
      </Text>

      <TouchableOpacity
        style={s.btn}
        onPress={() => setRenders((prev) => prev + 1)}
      >
        <Text style={s.btnText}>บังคับ re-render</Text>
      </TouchableOpacity>

      <View style={s.note}>
        <Text style={s.noteText}>
          เปิด Console จะเห็น "คำนวณค่าเริ่มต้น..." แค่ครั้งเดียว
          แม้กด re-render กี่ครั้ง
        </Text>
      </View>
    </View>
  );
}

// ===== STYLE =====
const s = StyleSheet.create({
  container: {
    padding: 20, /*ขอบใน*/
    alignItems: 'center', /*จัดกลาง*/
    gap: 8, /*เว้นช่อง*/
  },

  label: {
    color: '#8b949e', /*สี*/
    fontSize: 15, /*ขนาดตัวอักษร*/
    marginTop: 10,/*เว้นบน*/
  },

  value: {
    color: '#61dafb', /*สี*/
    fontSize: 40, /*ขนาดตัวอักษร*/
    fontWeight: '800',/*ตัวหนา*/
    marginVertical: 6, /*เว้นบนล่าง*/
  },

  renderLabel: {
    color: '#c9d1d9', /*สั*/
    fontSize: 16, /*ขนาดตัวอักษร*/
    marginTop: 14, /*เว้นบน*/
  },

  btn: {
    backgroundColor: '#21262d', /*พื้นหลัง*/
    borderWidth: 1, /*เส้นขอบ*/
    borderColor: '#30363d', /*สีเส้นขอบ*/
    paddingVertical: 12, /*ระยะขอบในบนล่าง*/
    paddingHorizontal: 24, /*ขอบในซ้ายขวา*/
    borderRadius: 10, /*มุมโค้ง*/
    marginTop: 6, /*เว้นบน*/
  },

  btnText: {
    color: '#c9d1d9', /*สี*/
    fontSize: 16, /*ขนาดตัวอักษร*/
    fontWeight: '600', /*ตัวหนา*/
  },

  note: {
    marginTop: 16, /*เว้นบน*/
    backgroundColor: '#161b22', /*พิ้นหลัง*/
    borderRadius: 10, /*มุมโค้ง*/
    padding: 14, /*ขอบใน*/
    borderWidth: 1, /*เส้นขอบ*/
    borderColor: '#30363d', /*สีเส้นขอบ*/
  },

  noteText: {
    color: '#8b949e', /*สี*/
    fontSize: 14, /*ขนาดตัวอักษร*/
    lineHeight: 21, /*ระยะบรรทัด*/
  },
});
export default Ex7Lazy