import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

// ========== ใบงาน ข้อ 4: Profile Form (object) ==========
const Ex4Profile = ({navigation}) => {

  // (1) ประกาศ state ชื่อ form เป็นออบเจกต์
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    age: '',
  });

  // (2) ฟังก์ชัน updateField(key, value)
  const updateField = (key, value) => {
    setForm({
      ...form,
      [key]: value,
    });
  };

  return (
    <View style={s.container}>

      {/* (3) ผูก value และ onChangeText */}
      <Field
        label="ชื่อ"
        value={form.firstName}
        onChangeText={(text) => updateField('firstName', text)}
      />

      <Field
        label="นามสกุล"
        value={form.lastName}
        onChangeText={(text) => updateField('lastName', text)}
      />

      <Field
        label="อายุ"
        value={form.age}
        keyboardType="numeric"
        onChangeText={(text) => updateField('age', text)}
      />

      <View style={s.preview}>
        <Text style={s.previewLabel}>ตัวอย่างข้อมูล</Text>

        {/* (4) แสดงชื่อและนามสกุล */}
        <Text style={s.previewText}>
          {form.firstName} {form.lastName}
        </Text>

        {/* (5) แสดงอายุ */}
        <Text style={s.previewMeta}>
          อายุ {form.age} ปี
        </Text>
      </View>

    </View>
  );
}

function Field({ label, ...props }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput
        style={s.input}
        placeholderTextColor="#6e7681"
        {...props}
      />
    </View>
  );
}

// ===== STYLE =====
const s = StyleSheet.create({
  container: {
    padding: 20, /*ระยะขอบใน 20 */
    gap: 14, /*เว้นช่องระหว่างลูก 14 */
  },

  label: {
    color: '#8b949e', /*สี*/
    fontSize: 14, /*ขนาดตัวอักษร*/
  },

  input: {
    borderWidth: 1, /*เส้นขอบ 1 */
    borderColor: '#30363d', /*สี'#30363d'*/
    backgroundColor: '#161b22', /*พื้นหลัง'*/
    color: '#c9d1d9', /*สี*/
    padding: 12, /*ระยะขอบใน 12 */
    borderRadius: 10, /*มุมโค้ง 10*/
    fontSize: 16,  /*ขนาดตัวอักษร 10*/
  },

  preview: {
    marginTop: 10, /*เว้นบน*/
    backgroundColor: '#161b22', /*พื้นหลัง*/
    borderRadius: 10, /*มุมโค้ง */
    padding: 16, /*ขอบใน*/
    borderWidth: 1, /*เส้นขอบ*/
    borderColor: '#30363d', /*สีเส้นขอบ */
  },

  previewLabel: {
    color: '#8b949e', /*สี*/
    fontSize: 13, /*ขนาดตัวอักษร */
    marginBottom: 6, /*เว้นล่าง*/
  },

  previewText: {
    color: '#61dafb', /*สีฟ้า*/
    fontSize: 20, /*ขนาดตัวอักษร */
    fontWeight: '700', /*ตัวหนา */
  },

  previewMeta: {
    color: '#c9d1d9', /*สี */
    fontSize: 15, /*ขนาดตัวอักษร */
    marginTop: 4, /*เว้นบน*/
  },
});
export default Ex4Profile