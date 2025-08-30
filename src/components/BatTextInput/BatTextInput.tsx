import React from 'react';
import { TextInput } from 'react-native';

import { styles } from './styles';

interface iBatTextInputProps{
    pass: string
}

export function BatTextInput({pass}:iBatTextInputProps) {
  return (
      <TextInput style={styles.inputer} placeholder='pass' value={pass} />
  );
}