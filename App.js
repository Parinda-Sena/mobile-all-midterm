import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,TouchableOpacity } from 'react-native';
import { PHOTO } from './src/data';
import { color, TOP_INSET } from './src/theme';
import GalleryScreen from './src/GalleryScreen';
import Favorite from './src/Favorite';


export default function App() {
  const [tab, setTab] = useState('gallery')

  const [favorite, saetFavorite] = useState([])

 const toggleFavorite = (id) => {
  setFavorite((prev) => 
    prev.includes(id) 
      ? prev.filter((item) => item !== id) 
      : [...prev, id]
  );
};

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={[styles.header, { paddingTop: TOP_INSET + 10 }]}>
        <Text style={styles.title}>{tab ==='gallery'? 'GALLERY' :'Favorite pictuer' }</Text>
      </View>

      <View style={styles.body}>
        {tab === 'gallery' ?
          <GalleryScreen onToggle={toggleFavorite}/>:
           <Favorite onToggle={toggleFavorite}/> 
          }
      </View>

      <View style={styles.tabbar}>
        {/*<Text style={{color: colors.cyan}}>{tab}</Text>*/}
        <TabButton label = 'Gallery' pressing ={() => setTab('gallery')} active={tab==='gallery'} />
        <TabButton label ='Favorite'pressing ={() => setTab('favorite')} active={tab=== 'favorite'}/>
        <TabButton label ={`Favorite (${favorite.length})`} pressing={()=> setTab ('favorite')} active={tab ==='favorite'}/>  
      </View>
    </View>
  );
}

const TabButton = ({ label, active, onPress }) => {
  return (
    <TouchableOpacity style={styles.tab} onPress={onPress}>
      <Text style={[styles.tabText, active && styles.activeTabText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  root:{flex:1,backgroundColor:color.bg},
  header:{paddingHorizontal:16, paddingBottom:14,borderBottomColor:color.border, borderBottomWidth:1,backgroundColor:color.surface},
  title: {color: color.cyan,fontSize:23,fontWeight:'700'},
  body:{flex:1},
  tabbar: {flexDirection:'row', borderTopWidth:1,borderTopColor:color.border,backgroundColor: color.surface},
  tab:{flex:1,paddingVertical:14,alignItems:'center'},
  tabText:{color: color.muted,fontSize:16,fontWeight:'600'},
  tabActive:{color: color.cyan  }

});
