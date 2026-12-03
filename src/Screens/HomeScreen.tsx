import React from 'react';
import { Image, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DashedLine from '@/components/DashedLine';
import { categories, formatRM, getCostPerServing } from '@/data/recipes';
import { styles } from '@/styles/styles';

const allRecipes = categories.flatMap((category) => category.recipes);

const cheapestThree = [...allRecipes]
  .sort((a, b) => getCostPerServing(a) - getCostPerServing(b))
  .slice(0, 3);

const photos = allRecipes.slice(0, 3);

// how much each photo is tilted on wide screens
const tilts = ['-4deg', '3deg', '-2deg'];

export default function HomeScreen({ navigation }: any) {
  const { width } = useWindowDimensions();
  const isWide = width >= 768; // laptop / tablet / split-screen wide window

  return (
    <SafeAreaView style={[styles.screen, styles.homeScreen]} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.homeScroll}
        contentContainerStyle={styles.homeScrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.homeHeroBg}>
          <Image
            source={require('../../assets/images/BCR-logo.png')}
            style={styles.homeLogo}
            accessibilityLabel="Bachelor Cooking Recipes logo"
          />
          <Text style={styles.homeWelcome}>
            Welcome to Bachelor Cooking! Cheap & simple meals for people cooking for Bachelors.
          </Text>
        </View>

        <View style={[styles.homeBody, isWide && styles.homeBodyWide]}>
          <View style={[styles.homePhotoRow, isWide && styles.homePhotoRowWide]}>
            {photos.map((recipe, index) => (
              <Image
                key={recipe.id}
                source={recipe.image}
                style={[
                  styles.homePhoto,
                  isWide && styles.homePhotoWide,
                  isWide && { transform: [{ rotate: tilts[index] }] },
                ]}
              />
            ))}
          </View>

          <View style={styles.homeReceipt}>
            <Text style={styles.homeReceiptLabel}>TOP 3 CHEAPEST MEALS</Text>
            <DashedLine />
            {cheapestThree.map((recipe, index) => (
              <View key={recipe.id} style={styles.homeReceiptItem}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => navigation.navigate('RecipeDetail', { id: recipe.id })}
                  style={({ pressed }) => [styles.homeReceiptRow, pressed && styles.pressed]}>
                  {({ pressed, hovered }: any) => (
                    <>
                      <Text
                        style={[
                          styles.homeReceiptName,
                          (hovered || pressed) && styles.homeReceiptNameHover,
                        ]}
                        numberOfLines={1}>
                        {index + 1}. {recipe.name}
                      </Text>
                      <Text style={styles.homeReceiptPrice}>
                        {formatRM(getCostPerServing(recipe))}
                      </Text>
                    </>
                  )}
                </Pressable>
                <DashedLine />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.homeButtons, isWide && styles.homeButtonsWide]}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('RecipeList')}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>View Recipes</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('About')}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>About Us</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
