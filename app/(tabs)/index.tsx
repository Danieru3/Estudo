import VideoPost from '@/components/VideoPost';
import { DATA } from '@/constants/Videos';
import { useCallback, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';

export default function Feed() {
  const [activeId, setActiveId] = useState(DATA[0].id);
  const [containerHeight, setContainerHeight] = useState(0);

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      setActiveId(viewableItems[0].item.id);
    }
  }, []);

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  return (
    <View 
      style={{ flex: 1, backgroundColor: 'black' }}
      onLayout={(e) => setContainerHeight(e.nativeEvent.layout.height)}
    >
      {containerHeight > 0 && (
        <FlatList
          data={DATA}
          renderItem={({ item }) => (
            <VideoPost 
              item={item} 
              isVisible={activeId === item.id} 
              height={containerHeight} 
            />
          )}
          keyExtractor={(item) => item.id}
          pagingEnabled={true}
          showsVerticalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
        />
      )}
    </View>
  );
}