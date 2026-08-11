import { useState } from 'react';
import {View,Text,TextInput,FlatList,TouchableOpacity,StyleSheet,} from 'react-native';

const Ex5TodoList = ({ navigation }) => {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);

  // เพิ่มงาน
  const addTodo = () => {
    if (text.trim() === '') return;

    const item = {
      id: Date.now().toString(),
      title: text,
      done: false,
    };

    setTodos([...todos, item]);
    setText('');
  };

  // ลบงาน
  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // สลับ done
  const toggleDone = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  };

  return (
    <View style={s.container}>
      <View style={s.inputRow}>
        <TextInput
          style={s.input}
          placeholder="เพิ่มงานที่ต้องทำ..."
          placeholderTextColor="#6e7681"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addTodo}
        />

        <TouchableOpacity style={s.addBtn} onPress={addTodo}>
          <Text style={s.addBtnText}>เพิ่ม</Text>
        </TouchableOpacity>
      </View>

      <Text style={s.counter}>
        ทั้งหมด {todos.length} รายการ เสร็จแล้ว{' '}
        {todos.filter((todo) => todo.done).length}
      </Text>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={s.item}>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => toggleDone(item.id)}
            >
              <Text
                style={[
                  s.itemText,
                  item.done && s.itemDone,
                ]}
              >
                {item.done ? 'X' : 'O'} {item.title}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => removeTodo(item.id)}
              hitSlop={10}
            >
              <Text style={s.delete}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={s.empty}>- ลองเพิ่มดูสิ</Text>
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1, /*ยืดเต็มพื้นที่ flex*/
    padding: 20, /*ระยะขอบใน*/
  },

  inputRow: {
    flexDirection: 'row', /*เรียงแนวนอน*/
    gap: 8, /*เว้นช่อง*/
    marginBottom: 12, /*เว้นล่าง*/
  },

  input: {
    flex: 1, /*ยืดเต็มพื้นที่*/
    borderWidth: 1, /*เส้นขอบ*/
    borderColor: '#30363d', /*สีเส้นขอบ*/
    backgroundColor: '#161b22',  /*พื้นหลัง*/
    color: '#c9d1d9', /*สี*/
    padding: 12, /*ระยะขอบใน*/
    borderRadius: 10,  /*มุมโค้ง*/
    fontSize: 16,  /*ขนาดตัวอักษร*/
  },

  addBtn: {
    backgroundColor: '#238636', /*พื้น*/
    paddingHorizontal: 20, /*ขอบในซ้ายขวา−*/
    justifyContent: 'center', /*จัดกลางแนวตั้ง*/
    borderRadius: 10, /*มุมโค้ง*/
  },

  addBtnText: {
    color: 'white', /*สั*/
    fontWeight: '700', /*ตัวหนา*/
    fontSize: 16, /*ขนาดตัวอักษร*/
  },

  counter: {
    color: '#8b949e', /*สี*/
    fontSize: 13, /*ขนาดตัวอักษร*/
    marginBottom: 10, /*เว้นล่าง*/
  },

  item: {
    flexDirection: 'row', /*เรียงแนวนอน*/
    alignItems: 'center', /*จัดกึ่งกลางแนวตั้ง,*/
    backgroundColor: '#161b22', /*พื้นหลัง*/
    borderWidth: 1, /*เส้นขอบ*/
    borderColor: '#30363d', /*สีเส้น*/
    borderRadius: 10, /*มุมโค้ง*/
    padding: 14, /*ระยะขอบใน*/
    marginBottom: 8, /*เว้นล่าง*/
  },

  itemText: {
    color: '#c9d1d9', /*สี*/
    fontSize: 16, /*ขนาดตัวอักษร*/
  },

  itemDone: {
    color: '#6e7681', /*สี*/
    textDecorationLine: 'line-through', /*ขีดฆ่า*/
  },

  delete: {
    color: '#f85149', /*สี*/
    fontWeight: '600', /*ตัวหนา*/
    fontSize: 14, /*ขนาดตัวอักษร*/
    marginLeft: 12, /*เว้นซ้าย*/
  },

  empty: {
    color: '#6e7681', /*สี*/
    textAlign: 'center', /*จัดกลาง*/
    marginTop: 20, /*เว้นบน*/
    fontSize: 15, /*ขนาดตัวอักษร*/
  },
});

export default Ex5TodoList