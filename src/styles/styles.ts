// ONE shared styles file for the whole app (external styling).
// 1. Theme values (colours, sizes) at the top — use these instead of typing hex codes.
// 2. One StyleSheet below, split into sections per screen.
//    Only edit your own screen's section to avoid merge conflicts.
import { Platform, StyleSheet } from "react-native";

// ---------- Theme ----------
// "Pandan" palette: pandan green for buttons and selections, warm brown for
// section headings, and prices shown as light green "price tag" pills.
// All text colours pass the 4.5:1 contrast check.
export const colors = {
  background: "#F6F9F2", // light green-cream screen background
  surface: "#FFFFFF", // cards and inputs sit on top of the background
  text: "#1F2A1C", // very dark green instead of pure black
  textMuted: "#5B6B55",
  border: "#DCE6D5",
  borderStrong: "#C5D4BC",
  placeholder: "#E8EFE2", // shown while a photo loads
  primary: "#2F6B3B", // pandan green: buttons, selected chips, Back, step numbers
  primarySoft: "#E3EEDC", // light pandan tint
  heading: "#7C4A21", // warm brown for category titles and section headings
  price: "#1E4D28", // dark green text on the price tag
  priceTag: "#E3EEDC", // light green price tag background
  receipt: "#FFFEFA", // paper colour of the ingredient "receipt"
  receiptBorder: "#DCE6D5",
  dashed: "#9DAE94", // dashed lines on the receipt
  onDark: "#FFFFFF", // text on green buttons
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 8, md: 12, lg: 14, pill: 999 };

export const fontSize = {
  caption: 12,
  small: 13,
  body: 15,
  button: 16,
  heading: 18,
  title: 26,
  hero: 30,
};

// Monospace font for prices and the receipt card
export const fonts = {
  mono: Platform.select({
    ios: "Menlo",
    android: "monospace",
    default: "monospace",
  }),
};

export const styles = StyleSheet.create({
  // ---------- Shared (every screen) ----------
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  pressed: {
    opacity: 0.6,
  },
  primaryButton: {
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: colors.onDark,
    fontSize: fontSize.button,
    fontWeight: "600",
  },
  secondaryButton: {
    height: 52,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: fontSize.button,
    fontWeight: "600",
  },
  // DashedLine component: a clipped dashed box, only the top edge shows
  dashedClip: {
    height: 1.5,
    overflow: "hidden",
  },
  dashedBox: {
    height: 4,
    borderWidth: 1.5,
    borderColor: colors.dashed,
    borderStyle: "dashed",
  },

  // ---------- Header (components/Header.tsx) ----------
  headerBar: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerSide: {
    width: 84,
    height: 44,
    justifyContent: "center",
  },
  headerBack: {
    paddingHorizontal: spacing.sm,
  },
  headerRight: {
    alignItems: "flex-end",
  },
  headerBackText: {
    fontSize: fontSize.body,
    fontWeight: "600",
    color: colors.primary,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: fontSize.heading,
    fontWeight: "700",
    color: colors.text,
  },

  // ---------- Home screen ----------
  homeScreen: {
    backgroundColor: colors.background,
  },
  homeHeroBg: {
    backgroundColor: colors.primary,
    paddingTop: spacing.md,
    paddingBottom: 48,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
    gap: spacing.md,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  homeLogoWrap: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: colors.primarySoft,
  },
  homeLogo: {
    width: 190,
    height: 190,
    borderRadius: 95,
    overflow: "hidden",
    resizeMode: "cover",
    borderWidth: 4,
    borderColor: colors.primarySoft,
  },
  homeTitle: {
    fontSize: fontSize.hero,
    fontWeight: "800",
    color: colors.onDark,
    textAlign: "center",
    letterSpacing: 0.3,
  },
  homeWelcome: {
    fontSize: fontSize.button,
    color: colors.primarySoft,
    textAlign: "center",
    lineHeight: 23,
  },
  homeBody: {
    paddingHorizontal: spacing.xl,
    marginTop: -32,
    gap: spacing.lg,
  },
  homePhotoRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  homePhoto: {
    flex: 1,
    flexBasis: 0,
    minWidth: 0,
    height: 92,
    borderRadius: radius.lg,
    borderWidth: 3,
    borderColor: colors.surface,
    backgroundColor: colors.placeholder,
    resizeMode: "cover",
  },
  homeReceipt: {
    backgroundColor: colors.receipt,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.receiptBorder,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  homeReceiptLabel: {
    fontFamily: fonts.mono,
    fontSize: fontSize.caption,
    letterSpacing: 1.5,
    color: colors.textMuted,
    textAlign: "center",
  },
  homeReceiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
  },
  homeReceiptItem: {
    gap: spacing.sm,
  },
  homeReceiptName: {
    flex: 1,
    fontSize: fontSize.heading,
    fontWeight: "700",
    color: colors.heading,
  },
  homeReceiptNameHover: {
    color: colors.primary,
    textDecorationLine: "underline",
  },
  homeReceiptPrice: {
    fontFamily: fonts.mono,
    fontSize: fontSize.body,
    fontWeight: "700",
    color: colors.price,
    backgroundColor: colors.priceTag,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    overflow: "hidden",
  },
  homeButtons: {
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
  },
  homeBodyWide: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
  },
  homePhotoRowWide: {
    gap: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  homePhotoWide: {
    height: 170,
    borderWidth: 6,
    borderRadius: radius.md,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  homeButtonsWide: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
  },
  homeScroll: {
    flex: 1,
  },
  homeScrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.lg,
  },
  // ---------- Recipe List screen (us) ----------
  // Search bar
  searchInput: {
    height: 44,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    fontSize: fontSize.body,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  // Budget filter (new feature)
  filterBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
    gap: spacing.sm,
  },
  filterLabel: {
    fontSize: fontSize.caption,
    fontWeight: "600",
    letterSpacing: 0.7,
    color: colors.textMuted,
  },
  filterChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  chip: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    justifyContent: "center",
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  chipText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  chipTextSelected: {
    color: colors.onDark,
  },
  // List
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  listSectionHeader: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    gap: 6,
  },
  listSectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  listSectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: colors.heading,
  },
  listSectionNote: {
    fontFamily: fonts.mono,
    fontSize: fontSize.caption,
    color: colors.textMuted,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: 64,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  listRowPressed: {
    backgroundColor: colors.primarySoft,
  },
  listThumb: {
    width: 56,
    height: 56,
    borderRadius: radius.sm,
    resizeMode: "cover",
    backgroundColor: colors.placeholder,
  },
  listRowText: {
    flex: 1,
    gap: 3,
  },
  listEmpty: {
    marginTop: spacing.xl,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
  },
  listName: {
    fontSize: fontSize.body,
    fontWeight: "600",
    color: colors.text,
  },
  listMeta: {
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  // price shown as a small "price tag" pill
  listPrice: {
    fontFamily: fonts.mono,
    fontSize: 14,
    fontWeight: "700",
    color: colors.price,
    backgroundColor: colors.priceTag,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    overflow: "hidden", // needed on iOS for rounded corners on <Text>
  },

  // ---------- Recipe Detail screen (us) ----------
  detailPhoto: {
    width: "100%",
    height: 220,
    resizeMode: "cover", // fill the box, cropping the edges if needed
    backgroundColor: colors.placeholder,
  },
  detailContent: {
    padding: 20,
    paddingBottom: spacing.xxl,
    gap: 20,
  },
  detailTitle: {
    fontSize: fontSize.title,
    fontWeight: "700",
    color: colors.text,
  },
  // Prep / Level / Category boxes
  detailInfoRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  detailInfoBox: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    gap: 2,
  },
  detailInfoLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.7,
    color: colors.textMuted,
  },
  detailInfoValue: {
    fontSize: fontSize.body,
    fontWeight: "600",
    color: colors.text,
  },
  // Servings stepper (new feature)
  servingsBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    paddingLeft: 14,
    paddingRight: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  servingsLabel: {
    fontSize: fontSize.body,
    fontWeight: "600",
    color: colors.text,
  },
  servingsHint: {
    fontSize: fontSize.caption,
    color: colors.textMuted,
  },
  servingsControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  servingsButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  servingsButtonDark: {
    backgroundColor: colors.primary,
  },
  servingsButtonDisabled: {
    opacity: 0.3,
  },
  servingsButtonText: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.primary,
  },
  servingsButtonTextDark: {
    color: colors.onDark,
  },
  servingsCount: {
    minWidth: 32,
    textAlign: "center",
    fontFamily: fonts.mono,
    fontSize: fontSize.heading,
    fontWeight: "600",
    color: colors.text,
  },
  // Metric / Imperial switch (uses the chip styles from the Recipe List section)
  unitsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md, // label sits right next to its buttons
    marginTop: -spacing.sm,
  },
  // Receipt card (ingredients)
  receipt: {
    backgroundColor: colors.receipt,
    borderWidth: 1.5,
    borderColor: colors.receiptBorder,
    paddingTop: 18,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    gap: 10,
  },
  receiptHeading: {
    alignItems: "center",
    gap: 2,
  },
  receiptTitle: {
    fontFamily: fonts.mono,
    fontSize: fontSize.body,
    fontWeight: "600",
    letterSpacing: 1.8,
    color: colors.text,
  },
  receiptSubtitle: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.textMuted,
  },
  receiptRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  receiptQty: {
    width: 76,
    fontFamily: fonts.mono,
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  receiptName: {
    flex: 1,
    fontFamily: fonts.mono,
    fontSize: fontSize.small,
    color: colors.text,
  },
  receiptPrice: {
    fontFamily: fonts.mono,
    fontSize: fontSize.small,
    fontWeight: "600",
    color: colors.text,
  },
  receiptTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  receiptTotalText: {
    fontFamily: fonts.mono,
    fontSize: fontSize.body,
    fontWeight: "700",
    color: colors.primary,
  },
  receiptPerServingText: {
    fontFamily: fonts.mono,
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  receiptNote: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.textMuted,
    textAlign: "center",
  },
  // Method
  detailHeading: {
    fontSize: fontSize.heading,
    fontWeight: "700",
    color: colors.heading,
    marginBottom: spacing.md,
  },
  stepRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumberText: {
    fontSize: fontSize.small,
    fontWeight: "700",
    color: colors.onDark,
  },
  detailStep: {
    flex: 1,
    fontSize: fontSize.body,
    lineHeight: 22,
    color: colors.text,
  },
  notFound: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xxl,
    gap: spacing.lg,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: colors.text,
  },
  notFoundBody: {
    fontSize: fontSize.body,
    textAlign: "center",
    color: colors.textMuted,
  },

  // ---------- About Us screen ----------
  aboutContent: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
  },
  aboutHero: {
    alignItems: "center",
    gap: spacing.sm,
  },
  aboutLogo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: "hidden",
    resizeMode: "cover",
    borderWidth: 4,
    borderColor: colors.primarySoft,
    backgroundColor: colors.placeholder,
  },
  aboutAppName: {
    fontSize: fontSize.title,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
  },
  aboutVersion: {
    fontFamily: fonts.mono,
    fontSize: fontSize.caption,
    color: colors.textMuted,
  },
  aboutCard: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  aboutHeading: {
    fontSize: fontSize.heading,
    fontWeight: "700",
    color: colors.heading,
  },
  aboutBody: {
    fontSize: fontSize.body,
    lineHeight: 24,
    color: colors.text,
  },
  aboutFeatureRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  aboutBullet: {
    fontSize: fontSize.body,
    lineHeight: 22,
    color: colors.primary,
    fontWeight: "700",
  },
  aboutFeatureText: {
    flex: 1,
    fontSize: fontSize.body,
    lineHeight: 22,
    color: colors.text,
  },
  aboutReceipt: {
    backgroundColor: colors.receipt,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.receiptBorder,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  aboutReceiptLabel: {
    fontFamily: fonts.mono,
    fontSize: fontSize.caption,
    letterSpacing: 1.5,
    color: colors.textMuted,
    textAlign: "center",
  },
  aboutMembersRow: {
    flexDirection: "row",
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  aboutMember: {
    flex: 1,
    flexBasis: 0,
    minWidth: 0,
    alignItems: "center",
    gap: spacing.xs,
  },
  aboutAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  aboutAvatarText: {
    fontSize: fontSize.heading,
    fontWeight: "700",
    color: colors.onDark,
  },
  aboutMemberName: {
    fontSize: fontSize.small,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
  },
  aboutMemberRole: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.price,
    textAlign: "center",
  },
  // Weekly budget calculator (Option 3)
  aboutCalcRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  aboutCalcField: {
    flex: 1,
    gap: spacing.xs,
  },
  aboutCalcLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.7,
    color: colors.textMuted,
  },
  aboutCalcInput: {
    height: 44,
    paddingHorizontal: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    fontFamily: fonts.mono,
    fontSize: fontSize.body,
    color: colors.text,
  },
  aboutCalcResultBox: {
    marginTop: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.receiptBorder,
    backgroundColor: colors.receipt,
  },
  aboutCalcResultRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  aboutCalcResultLabel: {
    fontSize: fontSize.body,
    fontWeight: "600",
    color: colors.text,
  },
  aboutCalcResultPrice: {
    fontFamily: fonts.mono,
    fontSize: fontSize.heading,
    fontWeight: "700",
    color: colors.price,
    backgroundColor: colors.priceTag,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: radius.pill,
    overflow: "hidden",
  },
  aboutCalcHint: {
    fontSize: fontSize.small,
    color: colors.textMuted,
    textAlign: "center",
  },
  aboutFaqItem: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    padding: spacing.md,
    gap: spacing.xs,
  },
  aboutFaqItemOpen: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  aboutFaqHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  aboutFaqQuestion: {
    flex: 1,
    fontSize: fontSize.body,
    fontWeight: "600",
    color: colors.text,
  },
  aboutFaqIcon: {
    fontFamily: fonts.mono,
    fontSize: fontSize.heading,
    fontWeight: "700",
    color: colors.primary,
  },
  aboutFaqAnswer: {
    fontSize: fontSize.small,
    lineHeight: 20,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});
