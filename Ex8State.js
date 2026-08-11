import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// ========== ใบงาน ข้อ 8: แยก vs รวม state ==========
const Ex8State = ({ navigation }) => {
  // ===== STATE =====

  // แบบแยก
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  // แบบรวม
  const [status, setStatus] = useState({
    loading: false,
    error: null,
    data: null,
  });

  // โหลดข้อมูลแบบแยก
  const loadSeparate = () => {
    setLoading(true);
    setError(null);
    setData(null);

    setTimeout(() => {
      const success = Math.random() > 0.5;

      setLoading(false);

      if (success) {
        setData('โหลดข้อมูลสำเร็จ');
      } else {
        setError('เกิดข้อผิดพลาด');
      }
    }, 800);
  };

  // โหลดข้อมูลแบบรวม
  const loadCombined = () => {
    setStatus({
      loading: true,
      error: null,
      data: null,
    });

    setTimeout(() => {
      const success = Math.random() > 0.5;

      if (success) {
        setStatus({
          loading: false,
          error: null,
          data: 'โหลดข้อมูลสำเร็จ',
        });
      } else {
        setStatus({
          loading: false,
          error: 'เกิดข้อผิดพลาด',
          data: null,
        });
      }
    }, 800);
  };

  return (
    <View style={s.container}>
      <View style={s.panel}>
        <Text style={s.panelTitle}>แบบแยก (3 state)</Text>

        <Text style={s.result}>
          {loading
            ? 'กำลังโหลด...'
            : error
            ? error
            : data
            ? data
            : 'ยังไม่โหลด'}
        </Text>

        <TouchableOpacity style={s.btn} onPress={loadSeparate}>
          <Text style={s.btnText}>โหลดข้อมูล</Text>
        </TouchableOpacity>
      </View>

      <View style={s.panel}>
        <Text style={s.panelTitle}>แบบรวม (1 object)</Text>

        <Text style={s.result}>
          {status.loading
            ? 'กำลังโหลด...'
            : status.error
            ? status.error
            : status.data
            ? status.data
            : 'ยังไม่โหลด'}
        </Text>

        <TouchableOpacity style={s.btn} onPress={loadCombined}>
          <Text style={s.btnText}>โหลดข้อมูล</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ===== STYLE =====
const s = StyleSheet.create({
  container: {
    padding: 20, /*ขอบใน*/
    gap: 14, /*เว้นช่อง*/
  },

  panel: {
    backgroundColor: '#161b22',/*พื้นหลัง*/
    borderWidth: 1, /*เส้นขอบ*/
    borderColor: '#30363d', /*สีเส้นขอบ*/
    borderRadius: 12, 
    padding: 16,
    gap: 10,
  },

  panelTitle: {
    color: '#61dafb',
    fontSize: 16,
    fontWeight: '700',
  },

  result: {
    color: '#c9d1d9',
    fontSize: 18,
    fontWeight: '600',
  },

  btn: {
    backgroundColor: '#238636',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default Ex8State