// RECIPE DETAIL SCREEN — owner: us
// Reads the recipe id sent from the Recipe List (route parameter), looks the recipe up
// and shows its details. The ingredients are shown like a shop receipt with prices.
// New feature: servings - / + buttons. Changing the servings recalculates every
// ingredient amount, every price, the TOTAL and the cost PER SERVING.
// Error handling: shows "Recipe not found" if the id is missing or the data is incomplete.
// Styles: "Recipe Detail screen" section in src/styles/styles.ts
import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DashedLine from '@/components/DashedLine';
import Header from '@/components/Header';
import {
  formatAmount,
  formatRM,
  getCategoryTitle,
  getRecipeById,
  getTotalCost,
} from '@/data/recipes';
import { styles } from '@/styles/styles';

const MIN_SERVINGS = 1;
const MAX_SERVINGS = 10;

export default function RecipeDetailScreen({ route, navigation }: any) {
  // route.params holds the data sent by navigation.navigate('RecipeDetail', { id })
  const recipe = getRecipeById(route.params?.id);

  // number of servings the user wants to cook (starts at the recipe's own servings)
  const [servings, setServings] = useState(recipe ? recipe.servings : 1);
  // which measurement system to show the ingredient amounts in
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');

  // Error handling: unknown id, or a recipe with no ingredients / steps
  if (!recipe || recipe.ingredients.length === 0 || recipe.steps.length === 0) {
    return (
      <SafeAreaView style={styles.screen}>
        <Header navigation={navigation} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Recipe not found</Text>
          <Text style={styles.notFoundBody}>
            We couldn&apos;t load this recipe. It may be missing or its details are incomplete.
          </Text>
          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>Back to Recipes</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // how much to multiply every amount and price by, e.g. 4 servings of a 2-serving recipe = x2
  const scale = servings / recipe.servings;
  const total = getTotalCost(recipe, servings);

  return (
    <SafeAreaView style={styles.screen}>
      <Header navigation={navigation} />

      {/* ScrollView so long recipes can scroll */}
      <ScrollView>
        {/* food photo -- width and height must be set for <Image> to show */}
        <Image source={recipe.image} style={styles.detailPhoto} />

        <View style={styles.detailContent}>
          {/* name + quick info */}
          <View>
            <Text style={styles.detailTitle}>{recipe.name}</Text>
            <View style={styles.detailInfoRow}>
              <View style={styles.detailInfoBox}>
                <Text style={styles.detailInfoLabel}>PREP</Text>
                <Text style={styles.detailInfoValue}>{recipe.prepMins} min</Text>
              </View>
              <View style={styles.detailInfoBox}>
                <Text style={styles.detailInfoLabel}>LEVEL</Text>
                <Text style={styles.detailInfoValue}>{recipe.difficulty}</Text>
              </View>
              <View style={styles.detailInfoBox}>
                <Text style={styles.detailInfoLabel}>CATEGORY</Text>
                <Text style={styles.detailInfoValue}>{getCategoryTitle(recipe.categoryId)}</Text>
              </View>
            </View>
          </View>

          {/* New feature: servings - / + */}
          <View style={styles.servingsBox}>
            <View>
              <Text style={styles.servingsLabel}>Servings</Text>
              <Text style={styles.servingsHint}>Recipe makes {recipe.servings}</Text>
            </View>
            <View style={styles.servingsControls}>
              <Pressable
                onPress={() => setServings(servings - 1)}
                disabled={servings <= MIN_SERVINGS}
                style={[
                  styles.servingsButton,
                  servings <= MIN_SERVINGS && styles.servingsButtonDisabled,
                ]}>
                <Text style={styles.servingsButtonText}>−</Text>
              </Pressable>
              <Text style={styles.servingsCount}>{servings}</Text>
              <Pressable
                onPress={() => setServings(servings + 1)}
                disabled={servings >= MAX_SERVINGS}
                style={[
                  styles.servingsButton,
                  styles.servingsButtonDark,
                  servings >= MAX_SERVINGS && styles.servingsButtonDisabled,
                ]}>
                <Text style={[styles.servingsButtonText, styles.servingsButtonTextDark]}>+</Text>
              </Pressable>
            </View>
          </View>

          {/* Extra feature: switch ingredient amounts between metric and imperial */}
          <View style={styles.unitsRow}>
            <Text style={styles.servingsLabel}>Units</Text>
            <View style={styles.filterChips}>
              <Pressable
                onPress={() => setUnitSystem('metric')}
                style={[styles.chip, unitSystem === 'metric' && styles.chipSelected]}>
                <Text style={[styles.chipText, unitSystem === 'metric' && styles.chipTextSelected]}>
                  Metric
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setUnitSystem('imperial')}
                style={[styles.chip, unitSystem === 'imperial' && styles.chipSelected]}>
                <Text
                  style={[styles.chipText, unitSystem === 'imperial' && styles.chipTextSelected]}>
                  Imperial
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Ingredients shown as a shop receipt */}
          <View style={styles.receipt}>
            <View style={styles.receiptHeading}>
              <Text style={styles.receiptTitle}>INGREDIENTS</Text>
              <Text style={styles.receiptSubtitle}>for {servings} serving(s)</Text>
            </View>
            <DashedLine />

            {recipe.ingredients.map((item) => (
              <View key={item.name} style={styles.receiptRow}>
                <Text style={styles.receiptQty}>
                  {formatAmount(item.qty * scale, item.unit, unitSystem)}
                </Text>
                <Text style={styles.receiptName}>{item.name}</Text>
                <Text style={styles.receiptPrice}>{formatRM(item.price * scale)}</Text>
              </View>
            ))}

            <DashedLine />
            <View style={styles.receiptTotalRow}>
              <Text style={styles.receiptTotalText}>TOTAL</Text>
              <Text style={styles.receiptTotalText}>{formatRM(total)}</Text>
            </View>
            <View style={styles.receiptTotalRow}>
              <Text style={styles.receiptPerServingText}>PER SERVING</Text>
              <Text style={styles.receiptPerServingText}>{formatRM(total / servings)}</Text>
            </View>
            <DashedLine />
            <Text style={styles.receiptNote}>Prices are estimates and may vary by shop</Text>
          </View>

          {/* Method / instructions */}
          <View>
            <Text style={styles.detailHeading}>Method</Text>
            {recipe.steps.map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.detailStep}>{step}</Text>
              </View>
            ))}
          </View>

          {/* Back button to return to the Recipe List */}
          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
            <Text style={styles.secondaryButtonText}>Back to Recipes</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
