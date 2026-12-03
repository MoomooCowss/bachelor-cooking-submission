// A horizontal dashed line, like the tear lines on a shop receipt.
// React Native can't reliably draw a dashed border on only one side, so we draw
// a full dashed box and hide everything except its top edge.
import React from 'react';
import { View } from 'react-native';

import { styles } from '@/styles/styles';

export default function DashedLine() {
  return (
    <View style={styles.dashedClip}>
      <View style={styles.dashedBox} />
    </View>
  );
}
