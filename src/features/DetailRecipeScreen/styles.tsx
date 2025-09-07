import { Colors } from '@constants/colors';
import { Screen } from '@utils/helpers';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  cardContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    backgroundColor: Colors.primary.background,
    paddingBottom: 32,
    height: '100%',
  },
  image: { resizeMode: 'center', backgroundColor: 'transparent' },
  container: {
    flex: 1,
  },
  carouselItem: {
    backgroundColor: '#FFFFFF',
    // borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  imageContainer: {
    width: Screen.screenWidth,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  },
  wrapperImageContainer: {
    width: '100%',
    // height: 300,
    height: Screen.screenHeight * 0.65,
    // backgroundColor: 'red'
  },
  dotContainer: {
    flexDirection: 'row',
    // justifyContent: 'center',
    // alignItems: 'center',
    marginTop:18,
    marginBottom:10
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: Colors.primary.base,
  },
  inactiveDot: {
    backgroundColor: Colors.lightGray, // Choose an appropriate color
  },
  detailStepContainer: { alignItems: 'center', paddingHorizontal: 6, }
});
