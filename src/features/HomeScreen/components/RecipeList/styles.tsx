import { Colors } from '@utils/constants';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { marginHorizontal: 12, marginVertical: 8 },
  time: { color: '#888', textAlign: 'right', marginTop: 4 },
  viewRecipe: { color: Colors.danger.base, marginTop: 8, fontSize: 16 },
  description: { color: '#555', marginTop: 8 },
  uncookStatus: { borderColor: Colors.danger.base, color: Colors.danger.base },
  cookingStatus: { borderColor: Colors.primary.base, color: Colors.primary.base },
  cookedStatus: { borderColor: Colors.green.base, color: Colors.green.base },
  status: { borderWidth: 1, borderColor: Colors.primary.base, color: Colors.primary.base, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginTop: 4, alignSelf: 'flex-start' },
  title: { fontSize: 20, fontWeight: 'bold', },
  card: { marginBottom: 16, backgroundColor: '#fff', borderRadius: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 2, }
});
