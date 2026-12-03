// Shared top bar with a Back button. Used by Recipe List, Recipe Detail and About Us.
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { styles } from '@/styles/styles';

type HeaderProps = {
  navigation: any; // the navigation object the screen received
  title?: string;
  right?: React.ReactNode; // optional button on the right, e.g. a favourite heart
};

export default function Header({ navigation, title, right }: HeaderProps) {
  return (
    <View style={styles.headerBar}>
      {/* goBack() pops this screen off the stack, returning to the previous one */}
      <Pressable
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel="Back"
        hitSlop={8}
        style={({ pressed }) => [styles.headerSide, styles.headerBack, pressed && styles.pressed]}>
        <Text style={styles.headerBackText}>‹ Back</Text>
      </Pressable>
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>
      <View style={[styles.headerSide, styles.headerRight]}>{right}</View>
    </View>
  );
}
