// RECIPE LIST SCREEN — owner: us
// Shows the recipe categories with a FlatList; each category lists its recipes.
// New feature: budget filter buttons ("Any", "Under RM5", "Under RM10") that hide
// recipes costing more per serving than the chosen budget.
// Extra feature: search bar that filters recipes by name as you type.
// Styles: "Recipe List screen" section in src/styles/styles.ts
import React, { useState } from 'react';
import { FlatList, Image, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DashedLine from '@/components/DashedLine';
import Header from '@/components/Header';
import { categories, formatRM, getCostPerServing } from '@/data/recipes';
import { styles } from '@/styles/styles';

// Budget filter options. max 0 means "Any" (no limit).
const budgets = [
  { label: 'Any', max: 0 },
  { label: 'Under RM5', max: 5 },
  { label: 'Under RM10', max: 10 },
];

export default function RecipeListScreen({ navigation }: any) {
  // the selected budget (0 = Any)
  const [budget, setBudget] = useState(0);
  // the text typed in the search bar
  const [search, setSearch] = useState('');

  // keep only the recipes that match the search and are within the budget,
  // then remove categories that end up empty
  const visibleCategories = categories
    .map((category) => ({
      ...category,
      recipes: category.recipes.filter(
        (recipe) =>
          recipe.name.toLowerCase().includes(search.trim().toLowerCase()) &&
          (budget === 0 || getCostPerServing(recipe) <= budget),
      ),
    }))
    .filter((category) => category.recipes.length > 0);

  return (
    <SafeAreaView style={styles.screen}>
      <Header navigation={navigation} title="Recipes" />

      <View style={styles.filterBar}>
        {/* Extra feature: search by recipe name */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search recipes..."
          value={search}
          onChangeText={setSearch}
        />

        {/* New feature: budget filter buttons */}
        <Text style={styles.filterLabel}>MY BUDGET (PER SERVING)</Text>
        <View style={styles.filterChips}>
          {budgets.map((option) => (
            <Pressable
              key={option.label}
              onPress={() => setBudget(option.max)}
              style={[styles.chip, budget === option.max && styles.chipSelected]}>
              <Text style={[styles.chipText, budget === option.max && styles.chipTextSelected]}>
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* FlatList of categories -- data, keyExtractor and renderItem */}
      <FlatList
        data={visibleCategories}
        keyExtractor={(category) => category.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item: category }) => (
          <View>
            {/* category heading */}
            <View style={styles.listSectionHeader}>
              <View style={styles.listSectionHeaderRow}>
                <Text style={styles.listSectionTitle}>{category.title.toUpperCase()}</Text>
                <Text style={styles.listSectionNote}>per serving</Text>
              </View>
              <DashedLine />
            </View>

            {/* recipes in this category -- each one is pressable */}
            {category.recipes.map((recipe) => (
              <Pressable
                key={recipe.id}
                // send the recipe id to the Detail screen as a route parameter
                onPress={() => navigation.navigate('RecipeDetail', { id: recipe.id })}
                style={({ pressed }) => [styles.listRow, pressed && styles.listRowPressed]}>
                {/* food photo thumbnail */}
                <Image source={recipe.image} style={styles.listThumb} />
                <View style={styles.listRowText}>
                  <Text style={styles.listName}>{recipe.name}</Text>
                  <Text style={styles.listMeta}>
                    {recipe.prepMins} min · {recipe.difficulty}
                  </Text>
                </View>
                <Text style={styles.listPrice}>{formatRM(getCostPerServing(recipe))}</Text>
              </Pressable>
            ))}
          </View>
        )}
        // shown when no recipe matches the search / budget
        ListEmptyComponent={
          <Text style={styles.listEmpty}>No recipes match your search and budget.</Text>
        }
      />
    </SafeAreaView>
  );
}
