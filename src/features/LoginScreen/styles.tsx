import { Colors } from '@constants/colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Colors.screen.background,
  },
  scrollView: { flex: 1, justifyContent: 'center' },
  image: { alignSelf: 'center', resizeMode: 'center', },
  card: {
    backgroundColor: Colors.white,
    marginTop: 28,
    marginHorizontal: 32,
    paddingHorizontal: 40,
    paddingVertical: 24,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor:
      'orange',
    borderRadius: 10,
    marginTop: 20,
  },
  link: {
    // color: 'blue',
    marginTop: 10,
  },
});
