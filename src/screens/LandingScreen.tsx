import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Button from '@components/common/Button';
import { Colors } from '@constants/colors';
import { Fonts, FontSizes } from '@constants/fonts';
import { Spacing } from '@constants/spacing';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const TAGLINE_EN = 'Aapke sapno ke liye,\nsahi nivesh';
const TAGLINE_HI = 'अपने सपनों के लिए,\nसही निवेश';
const SUBTEXT =
  "India's first goal-matched investment discovery platform — built for every Indian, not just the wealthy.";
const CTA_LABEL = 'Sapno mein nivesh karo';
const CTA_SUBLABEL = 'सपनों में निवेश करो';

type Props = {
  onGetStarted?: () => void;
};

export default function LandingScreen({ onGetStarted }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" backgroundColor={Colors.black} />

      {/* ─── Header ──────────────────────────────── */}
      <View style={styles.header}>
        {/* Brand mark */}
        <View style={styles.brandMark}>
          <Ionicons name="diamond" size={18} color={Colors.lime} />
        </View>
        <Text style={styles.brandName}>Niveshak.AI</Text>

        {/* Language toggle */}
        <TouchableOpacity style={styles.langToggle} activeOpacity={0.7}>
          <Text style={styles.langActive}>EN</Text>
          <Text style={styles.langDivider}> | </Text>
          <Text style={styles.langInactive}>हिं</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ─── Hero Section ─────────────────────── */}
        <View style={styles.hero}>
          {/* Lime glow circle — decorative */}
          <View style={styles.glowCircle} />

          {/* Tagline */}
          <Text style={styles.tagline}>{TAGLINE_EN}</Text>
          <Text style={styles.taglineHindi}>{TAGLINE_HI}</Text>

          {/* Sub-text */}
          <Text style={styles.subtext}>{SUBTEXT}</Text>

          {/* Stats row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>9</Text>
              <Text style={styles.statLabel}>Instruments</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2 min</Text>
              <Text style={styles.statLabel}>To discover</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>EN | HI</Text>
              <Text style={styles.statLabel}>Languages</Text>
            </View>
          </View>
        </View>

        {/* ─── CTA Section ──────────────────────── */}
        <View style={styles.ctaSection}>
          <Button
            label={CTA_LABEL}
            variant="primary"
            size="lg"
            fullWidth
            onPress={onGetStarted}
          />
          <Text style={styles.ctaSubLabel}>{CTA_SUBLABEL}</Text>
          <Text style={styles.disclaimer}>
            Free to use · No login required · Not financial advice
          </Text>
        </View>

        {/* ─── How It Works ─────────────────────── */}
        <View style={styles.howSection}>
          <Text style={styles.sectionTitle}>How it works</Text>
          {HOW_STEPS.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const HOW_STEPS = [
  {
    title: 'Answer 9 questions',
    desc: 'Tell us your name, city, income, goal, and timeline in Hindi or English.',
  },
  {
    title: 'We project your corpus',
    desc: 'We calculate exactly how much you\'ll need — adjusted for 6% inflation.',
  },
  {
    title: 'Get matched instruments',
    desc: 'Not generic SIPs. Specific instruments matched to your risk and goal.',
  },
];

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: Colors.blackBorder,
  },
  brandMark: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.blackCard,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.blackBorder,
  },
  brandName: {
    flex: 1,
    fontFamily: Fonts.soraBold,
    fontSize: FontSizes.md,
    color: Colors.white,
    letterSpacing: 0.3,
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.blackCard,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.blackBorder,
  },
  langActive: {
    fontFamily: Fonts.soraSemiBold,
    fontSize: 12,
    color: Colors.lime,
  },
  langDivider: {
    fontFamily: Fonts.soraRegular,
    fontSize: 12,
    color: Colors.blackBorder,
  },
  langInactive: {
    fontFamily: Fonts.soraRegular,
    fontSize: 12,
    color: Colors.textMuted,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing[12],
  },
  hero: {
    paddingHorizontal: Spacing[5],
    paddingTop: Spacing[10],
    paddingBottom: Spacing[8],
    position: 'relative',
    overflow: 'hidden',
  },
  glowCircle: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.lime,
    opacity: 0.06,
  },
  tagline: {
    fontFamily: Fonts.soraExtraBold,
    fontSize: FontSizes['4xl'],
    color: Colors.white,
    lineHeight: 40,
    marginBottom: Spacing[2],
  },
  taglineHindi: {
    fontFamily: Fonts.hindiSemiBold,
    fontSize: FontSizes.xl,
    color: Colors.lime,
    lineHeight: 32,
    marginBottom: Spacing[5],
    opacity: 0.9,
  },
  subtext: {
    fontFamily: Fonts.soraRegular,
    fontSize: FontSizes.base,
    color: Colors.textMuted,
    lineHeight: 24,
    marginBottom: Spacing[8],
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.blackCard,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.blackBorder,
    paddingVertical: Spacing[4],
    paddingHorizontal: Spacing[3],
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontFamily: Fonts.soraBold,
    fontSize: FontSizes.lg,
    color: Colors.lime,
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: Fonts.soraRegular,
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.blackBorder,
  },
  ctaSection: {
    paddingHorizontal: Spacing[5],
    paddingBottom: Spacing[8],
    alignItems: 'center',
  },
  ctaSubLabel: {
    fontFamily: Fonts.hindiMedium,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: Spacing[2],
    marginBottom: Spacing[3],
  },
  disclaimer: {
    fontFamily: Fonts.soraRegular,
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
    opacity: 0.7,
  },
  howSection: {
    paddingHorizontal: Spacing[5],
    paddingTop: Spacing[4],
  },
  sectionTitle: {
    fontFamily: Fonts.soraSemiBold,
    fontSize: FontSizes.lg,
    color: Colors.white,
    marginBottom: Spacing[5],
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing[5],
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.blackCard,
    borderWidth: 1.5,
    borderColor: Colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing[3],
    marginTop: 2,
  },
  stepNumberText: {
    fontFamily: Fonts.soraBold,
    fontSize: FontSizes.sm,
    color: Colors.lime,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontFamily: Fonts.soraSemiBold,
    fontSize: FontSizes.base,
    color: Colors.white,
    marginBottom: 4,
  },
  stepDesc: {
    fontFamily: Fonts.soraRegular,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    lineHeight: 20,
  },
});

