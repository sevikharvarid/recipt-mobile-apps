import { Button } from '@components/Button';
import { MainText } from '@components/MainText';
import { MainView } from '@components/MainView';
import ModalWrapper from '@components/ModalWrapper';
import { ThemeColors } from '@type/context';
import { Colors } from '@utils/constants';
import { Recipe } from '@utils/services/database/db';
import React, { FC } from 'react';
import { ProgressBar } from 'react-native-paper';

type Props = {
  themeColors: ThemeColors;
  data?: Recipe;
  onClose?: VoidCallBack;
  onSave?: VoidCallBack;
};

const PopupShowRecipe: FC<Props> = ({ themeColors, onClose, onSave, data }) => {
  return (
    <ModalWrapper.Container>
      <MainView marginHorizontal={10} marginVertical={12}>
        <ModalWrapper.Header title={data?.name ?? "Recipe"} />
        <ModalWrapper.Body>
          <MainView marginVertical={10} />
          <MainText fontSize={16} fontWeight={'600'}>
            Bahan - bahan
          </MainText>
          {data?.ingredients?.map((ingredient) => <MainText key={ingredient.ingredient}>- {ingredient.ingredient}</MainText>)}
          <MainView marginVertical={8} />
          <MainText fontSize={16} fontWeight={'600'}>
            Langkah - langkah
          </MainText>
          {data?.steps?.map((ingredient, index) => <MainText key={ingredient.step}>{index + 1}. {ingredient.step}</MainText>)}
          <MainView marginVertical={10} />
          <ProgressBar style={{ height: 12, borderRadius: 4 }} progress={data?.recipe_progress?.percentage || 0} color={Colors.primary.base} visible />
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
              <MainText fontWeight={'bold'} color={themeColors.white}>Masak Sekarang</MainText>
            </Button>
          </MainView>
        </ModalWrapper.Footer>
      </MainView>
    </ModalWrapper.Container>
  );
};

export default PopupShowRecipe;
