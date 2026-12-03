import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import DashedLine from "@/components/DashedLine";
import Header from "@/components/Header";
import { colors, styles } from "@/styles/styles";

const features = [
  "Browse recipes sorted into categories",
  "See ingredients, steps, prep time and difficulty",
  "Check the cost of each meal before you buy",
  "Change servings and switch between metric and imperial",
];

//Added Feature FAQ
const faqs = [
  {
    id: "cost",
    question: "How is the cost worked out?",
    answer:
      "Each ingredient has an estimated grocery price. We add them up on the receipt card and divide by the number of servings so you see both total cost and cost per serving.",
  },
  {
    id: "servings",
    question: "How do I change servings?",
    answer:
      "Open any recipe and tap the − or + buttons in the Servings box. All ingredient amounts and receipt prices update automatically.",
  },
  {
    id: "units",
    question: "Can I switch between grams and cups/oz?",
    answer:
      "Yes! On the Recipe Detail screen, tap Metric or Imperial right below the servings stepper to convert ingredient measurements.",
  },
  {
    id: "budget",
    question: "How do I find meals within my budget?",
    answer:
      "Go to the Recipe List screen and tap one of the budget filter chips at the top (or search by recipe name) to narrow down your options.",
  },
];

// Group members and the screens they worked on
const members = [
  { name: "Wan Qing", role: "Home Screen" },
  { name: "Adrian", role: "About Us Screen" },
  { name: "Jing Fang", role: "Recipe Screens" },
];

export default function AboutScreen({ navigation }: any) {
  // Tracks which FAQ question is currently expanded (null = all closed)
  const [openFaqId, setOpenFaqId] = useState<string | null>("cost");

  // Weekly budget calculator inputs
  const [weeklyBudget, setWeeklyBudget] = useState("50");
  const [mealCount, setMealCount] = useState("10");

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  // Input validation and per-meal calculation
  const parsedBudget = parseFloat(weeklyBudget);
  const parsedMeals = parseInt(mealCount, 10);
  const hasInputs =
    weeklyBudget.trim().length > 0 && mealCount.trim().length > 0;
  const isValidCalculation =
    !isNaN(parsedBudget) &&
    parsedBudget > 0 &&
    !isNaN(parsedMeals) &&
    parsedMeals >= 1;
  const costPerMeal = isValidCalculation ? parsedBudget / parsedMeals : null;

  return (
    <SafeAreaView style={styles.screen}>
      <Header navigation={navigation} title="About Us" />
      <ScrollView
        contentContainerStyle={styles.aboutContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo + app name */}
        <View style={styles.aboutHero}>
          <Image
            source={require("../../assets/images/BCR-logo.png")}
            style={styles.aboutLogo}
            accessibilityLabel="Bachelor Cooking Recipes logo"
          />
          <Text style={styles.aboutAppName}>Bachelor Cooking Recipes</Text>
          <Text style={styles.aboutVersion}>Version 1.0.0</Text>
        </View>

        {/* Short description */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutHeading}>About the app</Text>
          <Text style={styles.aboutBody}>
            Bachelor Cooking is a recipe app for students and anyone cooking for
            one. Every recipe lists its ingredients like a shop receipt, so you
            know what a meal costs before you buy anything.
          </Text>
        </View>

        {/* What you can do */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutHeading}>What you can do</Text>
          {features.map((item) => (
            <View key={item} style={styles.aboutFeatureRow}>
              <Text style={styles.aboutBullet}>•</Text>
              <Text style={styles.aboutFeatureText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Weekly Budget Calculator */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutHeading}>Weekly budget calculator</Text>
          <Text style={styles.aboutBody}>
            Enter your weekly food budget and how many meals you plan to cook to
            find your target budget per meal.
          </Text>

          <View style={styles.aboutCalcRow}>
            <View style={styles.aboutCalcField}>
              <Text style={styles.aboutCalcLabel}>WEEKLY BUDGET ($)</Text>
              <TextInput
                style={styles.aboutCalcInput}
                value={weeklyBudget}
                onChangeText={setWeeklyBudget}
                placeholder="e.g. 50"
                placeholderTextColor={colors.textMuted}
                keyboardType="decimal-pad"
                accessibilityLabel="Weekly food budget"
              />
            </View>

            <View style={styles.aboutCalcField}>
              <Text style={styles.aboutCalcLabel}>NUMBER OF MEALS</Text>
              <TextInput
                style={styles.aboutCalcInput}
                value={mealCount}
                onChangeText={setMealCount}
                placeholder="e.g. 10"
                placeholderTextColor={colors.textMuted}
                keyboardType="number-pad"
                accessibilityLabel="Number of meals per week"
              />
            </View>
          </View>

          <View style={styles.aboutCalcResultBox}>
            {costPerMeal !== null ? (
              <View style={styles.aboutCalcResultRow}>
                <Text style={styles.aboutCalcResultLabel}>
                  Target spend per meal
                </Text>
                <Text style={styles.aboutCalcResultPrice}>
                  ${costPerMeal.toFixed(2)}
                </Text>
              </View>
            ) : (
              <Text style={styles.aboutCalcHint}>
                {hasInputs
                  ? "Please enter a budget above $0 and at least 1 meal."
                  : "Enter both values above to calculate your budget per meal."}
              </Text>
            )}
          </View>
        </View>

        {/* Interactive FAQ */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutHeading}>FAQ</Text>
          {faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <Pressable
                key={faq.id}
                onPress={() => toggleFaq(faq.id)}
                style={({ pressed }) => [
                  styles.aboutFaqItem,
                  isOpen && styles.aboutFaqItemOpen,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
              >
                <View style={styles.aboutFaqHeader}>
                  <Text style={styles.aboutFaqQuestion}>{faq.question}</Text>
                  <Text style={styles.aboutFaqIcon}>{isOpen ? "−" : "+"}</Text>
                </View>
                {isOpen && (
                  <Text style={styles.aboutFaqAnswer}>{faq.answer}</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Group members, drawn like a receipt to match the rest of the app */}
        <View style={styles.aboutReceipt}>
          <Text style={styles.aboutReceiptLabel}>MADE BY</Text>
          <DashedLine />
          <View style={styles.aboutMembersRow}>
            {members.map((member) => (
              <View key={member.name} style={styles.aboutMember}>
                <View style={styles.aboutAvatar}>
                  <Text style={styles.aboutAvatarText}>
                    {member.name.charAt(0)}
                  </Text>
                </View>
                <Text style={styles.aboutMemberName}>{member.name}</Text>
                <Text style={styles.aboutMemberRole}>{member.role}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Browse Recipes button -> navigates directly to RecipeList */}
        <Pressable
          onPress={() => navigation.navigate("RecipeList")}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.primaryButtonText}>Browse Recipes</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
