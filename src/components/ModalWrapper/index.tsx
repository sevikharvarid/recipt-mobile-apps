import React from 'react';
import { Text, TextStyle, View } from 'react-native';
import RNModal, { ModalProps } from 'react-native-modal';

import { ToastInstance } from '@components/ToastWrapper';
import styles from './styles';

type ModalWrapperProps = {
  isVisible: boolean;
  children: React.ReactNode;
  [x: string]: any;
} & Partial<ModalProps>;

const ModalWrapper = ({
  isVisible = false,
  children,
  ...props
}: ModalWrapperProps) => {
  return (
    <RNModal
      isVisible={isVisible}
      animationInTiming={400}
      animationOutTiming={400}
      backdropTransitionInTiming={400}
      backdropTransitionOutTiming={400}
      {...props}>
      {children}
      <ToastInstance />
    </RNModal>
  );
};

const ModalContainer = ({ children }: { children: React.ReactNode }) => (
  <View style={styles.container}>{children}</View>
);

const ModalHeader = ({ title, textStyle }: { title: string, textStyle?: TextStyle }) => (
  <View style={styles.header}>
    <Text style={[styles.text, textStyle]}>{title}</Text>
  </View>
);

const ModalBody = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.body}>{children}</View>
);

const ModalFooter = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.footer}>{children}</View>
);

ModalWrapper.Header = ModalHeader;
ModalWrapper.Container = ModalContainer;
ModalWrapper.Body = ModalBody;
ModalWrapper.Footer = ModalFooter;

export default ModalWrapper;
