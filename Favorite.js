import {View, Text, StyleSheet} from 'react-native'
import {color} from './theme'

const Favorite = () => {
    return(
        <View style={styles.empty}>
            <Text>Favorite</Text>
            <Text style={styles.emptyText}>ยังไม่มีรูปที่กดถูกใจ</Text>
             <Text style={styles.emptyText}>กดหัวใจในแท็บ Gallery ก่อน </Text>
        </View>
    )
}

const styles=StyleSheet.create({
    list: {padding:14},
    row:{justifyContent: 'space-between'},
    empty: {flex:1,alignItems: 'center',justifyContent:'center',padding:30},
    emptyText: { color: color.text, fontSize: 18, fontWeight:'700'},
    exptyHint: {color:color.muted, fontSize: 15, marginTop: 6 }
})

export default Favorite