import { Button } from '@components/Button';
import { MainText } from '@components/MainText';
import { MainView } from '@components/MainView';
import ModalWrapper from '@components/ModalWrapper';
import { ThemeColors } from '@type/context';
import { Recipe } from '@utils/services/database/db';
import React, { FC } from 'react';

type Props = {
  themeColors: ThemeColors;
  data?: Recipe;
  onClose?: VoidCallBack;
  onSave?: VoidCallBack;
};

const PopupShowMarkProgress: FC<Props> = ({ themeColors, onClose, onSave, data }) => {
  return (
    <ModalWrapper.Container>
      <MainView marginHorizontal={10} marginVertical={12}>
        <ModalWrapper.Header textStyle={{ fontSize: 20, fontWeight: 'bold' }} title={"Tandai Step"} />
        <ModalWrapper.Body>
          <MainText textAlign='center' fontSize={18}>Apakah anda yakin ingin menandai step ini?</MainText>
        </ModalWrapper.Body>
        <ModalWrapper.Footer>
          <MainView flexDirection="row" gap={12}>
            <Button
              style={{ flex: 1 }}
              padding={16}
              outline
              background={themeColors.white}
              action={onClose}>
              <MainText color={themeColors.dark.neutral100}>Batal</MainText>
            </Button>
            <Button style={{ flex: 1 }} padding={16} action={onSave}>
              <MainText fontWeight={'bold'} color={themeColors.white}>Tandai</MainText>
            </Button>
          </MainView>
        </ModalWrapper.Footer>
      </MainView>
    </ModalWrapper.Container>
  );
};

export default PopupShowMarkProgress;
