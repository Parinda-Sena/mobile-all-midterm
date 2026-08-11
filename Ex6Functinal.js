import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Ex6Functinal = ({ navigation }) => {
  // ===== STATE =====
  const [count, setCount] = useState(0);

  // แบบผิด (+1 เท่านั้น)
  const addThreeWrong = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  // แบบถูก (+3)
  const addThreeRight = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <View style={s.container}><Text style={s.number}>{count}</Text>

      <TouchableOpacity
        style={[s.btn, s.wrong]}
        onPress={addThreeWrong}
      >
        <Text style={s.btnText}>+3 แบบผิด (- ได้แค่ +1)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[s.btn, s.right]}
        onPress={addThreeRight}
      >
        <Text style={s.btnText}>+3 แบบถูก (- prev =&gt; prev + 1)</Text>
      </TouchableOpacity>

      {/* ปุ่มรีเซ็ต */}
      <TouchableOpacity
        style={[s.btn, s.reset]}
        onPress={() => setCount(0)}
      >
        <Text style={s.btnTextGhost}>รีเซ็ต</Text>
      </TouchableOpacity>
    </View>
  );
}

// ===== STYLE =====
const s = StyleSheet.create({
  container: {
    padding: 20, /*ระยะขอบใน*/
    alignItems: 'center', /*จัดกึ่งกลางแนวนอน*/
    gap: 12, /*เว้นช่อง*/
  },

  number: {
    fontSize: 72, /*ขนาดตัวอักษร*/
    fontWeight: '800', /*ตัวหนา*/
    color: '#61dafb', /*สีฟ้า*/
    marginVertical: 16, /*เว้นบนล่าง*/
  },

  btn: {
    paddingVertical: 14, /*ระยะขอบในบนล่าง*/
    borderRadius: 10, /*มุมโค้ง*/
    alignItems: 'center', /*จัดกลาง*/
    width: '100%', /*กว้างเต็ม 100%*/
  },

  wrong: {
    backgroundColor: '#8b2c2c', /*สีพื้นหลัง*/
  },

  right: {
    backgroundColor: '#238636', /*สีพื้นหลัง*/
  },

  reset: {
    backgroundColor: 'transparent', /*สีพื้นหลัง*/
    borderWidth: 1, /*เส้นขอบ*/
    borderColor: '#30363d', /*สีเส้นขอบ*/
  },

  btnText: {
    color: '#fff', /*สี*/
    fontSize: 16, /*ขนาดตัวอักษร*/
    fontWeight: '600', /*ตัวหนา*/
  },

  btnTextGhost: {
    color: '#8b949e', /*สี*/
    fontSize: 16, /*ขนาดตัวอักษร*/
    fontWeight: '600', /*ตัวหนา*/
  },
});

export default Ex6Functinal