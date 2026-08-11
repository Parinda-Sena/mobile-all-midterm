import React from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { PHOTO } from './data';
import PhotoCard from './component/PhotoCard'; 

export default function GalleryScreen({ onToggle, favorites = [] }) {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={PHOTO}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <PhotoCard
            photo={item}
            onToggle={onToggle}
            isFav={favorites?.includes?.(item.id) || false} 
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: { padding: 10 },
  row: { justifyContent: 'space-between' },
});