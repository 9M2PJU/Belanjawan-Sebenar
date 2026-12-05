import React from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { InitialFocus } from '@actual-app/components/initial-focus';
import { Text } from '@actual-app/components/text';
import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';

import { Modal, ModalCloseButton, ModalHeader } from '#components/common/Modal';
import { pushModal } from '#modals/modalsSlice';
import type { Modal as ModalType } from '#modals/modalsSlice';
import { useDispatch } from '#redux';

type CreateAccountModalProps = Extract<
  ModalType,
  { name: 'add-account' }
>['options'];

export function CreateAccountModal(_props: CreateAccountModalProps) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const onCreateLocalAccount = () => {
    dispatch(pushModal({ modal: { name: 'add-local-account' } }));
  };

  return (
    <Modal name="add-account">
      {({ state }) => (
        <>
          <ModalHeader
            title={t('Add account')}
            rightContent={<ModalCloseButton onPress={() => state.close()} />}
          />
          <View
            style={{
              maxWidth: 500,
              gap: 24,
              color: theme.pageText,
            }}
          >
            <View style={{ gap: 10 }}>
              <InitialFocus>
                <Button
                  variant="primary"
                  style={{
                    padding: '10px 0',
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                  onPress={() => {
                    state.close();
                    onCreateLocalAccount();
                  }}
                >
                  <Trans>Create a local account</Trans>
                </Button>
              </InitialFocus>
              <View style={{ lineHeight: '1.4em', fontSize: 15 }}>
                <Text>
                  <Trans>
                    <strong>Create a local account</strong> if you want to add
                    transactions manually.
                  </Trans>
                </Text>
              </View>
            </View>
          </View>
        </>
      )}
    </Modal>
  );
}
