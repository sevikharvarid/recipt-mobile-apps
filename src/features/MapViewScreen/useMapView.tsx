import IcLogo from '@assets/svg/ic_logo.svg';
import { Header } from '@components/index';
import MapLibreGL, { CameraRef, MapViewRef, requestAndroidLocationPermissions } from "@maplibre/maplibre-react-native";
import { useAsyncEffect, useNavigate, useThemeContext } from '@states/hooks';
import { showErrorToast } from '@utils/helpers/utils';
import { firebaseDb } from '@utils/services';
import { Store } from '@utils/services/database/db';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import styles from './styles';

const apiKey = '83e8dc64-04cf-410f-bf5b-419825cfd4c8';
const styleUrl = `https://tiles.stadiamaps.com/styles/alidade_smooth.json?api_key=${apiKey}`;
const IS_ANDROID = Platform.OS === "android";

// default is [lat,long] it should be reversed to [long,lat] when to assign in coordinates
// const default_location: [number, number] = [-6.187084090393533, 106.82514862205376]
// Quirky step required on Android. See Android installation notes.
MapLibreGL.setAccessToken(apiKey);

const useMapView = () => {
  const mapViewRef = useRef<MapViewRef>(null);
  const cameraRef = useRef<CameraRef>(null);
  const { navigation, navigateScreen } = useNavigate();
  const { themeColors } = useThemeContext();
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store>();
  const [default_location, setDefaultLocation] = useState<[number, number]>([-6.187084090393533, 106.82514862205376]);


  const [isFetchingAndroidPermission, setIsFetchingAndroidPermission] =
    useState(IS_ANDROID);
  const [isAndroidPermissionGranted, setIsAndroidPermissionGranted] =
    useState(false);

  useEffect(() => {
    (async () => {
      if (IS_ANDROID) {
        const isGranted = await requestAndroidLocationPermissions();

        setIsAndroidPermissionGranted(isGranted);
        setIsFetchingAndroidPermission(false);
      }
    })();
  }, []);

  // get stores
  useAsyncEffect(async () => {
    try {
      const [storeDatas, defaultLocationData] = await Promise.all([
        firebaseDb().ref('/stores').once('value'),
        firebaseDb().ref('/default_location').once('value')
      ]);
      
      const storesDatasJson: any = storeDatas.toJSON();
      const defaultLocationJson: any = defaultLocationData.toJSON();

      const resStores = []
      for (let store in storesDatasJson) {
        resStores.push(storesDatasJson[store]);
      }

      setStores(resStores);
      setDefaultLocation([defaultLocationJson?.latitude ?? 0, defaultLocationJson?.longitude ?? 0]);
    } catch (error: any) {
      showErrorToast(`unable to get stores`, error)
    }
  }, [])

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      header: () => (
        <Header
          label={''}
          backgroundColor={themeColors.primary.base}
          colorLabel={themeColors.white}
          styleContainer={{ paddingVertical: 4 }}
          iconRight={<IcLogo style={styles.image} height={60} />}
        />
      ),
    });
  }, []);

  const onStorePressed = (store: Store) => {
    if (store.id == selectedStore?.id) {
      setSelectedStore(undefined);
      return;
    }
    setSelectedStore(store);
    cameraRef.current?.moveTo([store.longitude ?? 0, store.latitude ?? 0], 1000);
  }

  return { selectedStore, setSelectedStore, cameraRef, themeColors, styleUrl, IS_ANDROID, mapViewRef, default_location, stores, onStorePressed };
};
export default useMapView;
