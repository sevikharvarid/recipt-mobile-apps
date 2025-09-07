import IcLogo from '@assets/svg/ic_logo.svg';
import { MainView } from '@components/MainView';
import React, { FC } from 'react';
import { Text, View } from 'react-native';
import styles from './styles';

const socialMedia = ['Facebook', 'Instagram', 'Twitter']
const contactUs = ['myrecipe@gmail.com', '+6287877478197', 'Menoreh 1, Semarang']

type Props = {};

const Footer: FC<Props> = ({ }) => {
  return (
    <MainView style={styles.container}>
      <Text style={styles.boldTitleText}>MyRecipe.com</Text>
      <Text style={{ color: '#aaa', textAlign: 'left', marginVertical: 8 }}>
        MyRecipe.com is a place that you can please your soul and tummy with delicious food recipes of all cuisines. And our service is absolutely free.
      </Text>
      <Text style={{ color: '#aaa', marginTop: 4 }}>©2024 | All Rights Reserved</Text>
      <View style={{ flexDirection: 'row', marginTop: 14, }}>
        <MainView flex={2}>
          <Text style={styles.boldTitleText}>Contact Us</Text>
          <MainView marginTop={10} />
          <MainView gap={8}>
            {contactUs.map((contactUs) => <Text key={contactUs} style={[styles.text, { fontSize: 14 }]}>{contactUs}</Text>)}
          </MainView>
        </MainView>
        <MainView flex={1} >
          <Text style={styles.boldTitleText}>Socials</Text>
          <MainView marginTop={10} />
          <MainView gap={8}>
            {socialMedia.map((socialMedia) => <Text key={socialMedia} style={[styles.text, { fontSize: 14 }]}>{socialMedia}</Text>)}
          </MainView>
        </MainView>
        <MainView flex={1} >
          <IcLogo style={styles.image} height={100} width={'100%'} />
        </MainView>
      </View>
    </MainView>
  );
};


export default Footer;
