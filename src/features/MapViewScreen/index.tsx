import { MainView } from '@components/MainView';
import { Camera, MapView, MarkerView } from '@maplibre/maplibre-react-native';
import React from 'react';
import { Text, View } from 'react-native';
import { AnnotationContent, Bubble } from './components';
import styles from './styles';
import useMapView from "./useMapView";


const MapViewScreen = () => {
  const { selectedStore, setSelectedStore, cameraRef, mapViewRef, stores, default_location, onStorePressed } = useMapView();
  return (<View style={styles.page}>
    <MapView
      ref={mapViewRef}
      style={styles.map}
    >
      <Camera ref={cameraRef} zoomLevel={10} centerCoordinate={[default_location[1], default_location[0]]} />
      {
        stores?.map(store => {
          return <MarkerView coordinate={[store.longitude ?? 0, store.latitude ?? 0]}>
            <MainView >
              <AnnotationContent title="this is a marker view" btnText={store.name} onPress={() => onStorePressed(store)} />
            </MainView>
          </MarkerView>;
        })
      }
    </MapView>

    {selectedStore && <Bubble onPress={() => setSelectedStore(undefined)}>
      <MainView gap={10} padding={10}>
        <Text key="name">Nama: {selectedStore.name ?? ''}</Text>
        <Text key="Alamat">Alamat: {selectedStore.address ?? ''}</Text>
      </MainView>
    </Bubble>}
  </View>)
};

export { MapViewScreen };

