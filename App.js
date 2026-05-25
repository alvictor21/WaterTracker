import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useState } from 'react';

const { width } = Dimensions.get('window');
const TOTAL_BOTTLES = 5;

export default function HomeScreen() {
  const [drank, setDrank] = useState([]);

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const toggleBottle = (index) => {
    setDrank(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const percentage = Math.round((drank.length / TOTAL_BOTTLES) * 100);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0f1f3d" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>💧 Water Tracker</Text>
          <Text style={styles.dateText}>{today}</Text>
        </View>

        {/* HERO — WATER DROP */}
        <View style={styles.heroSection}>
          <Image
            source={require('../assets/waterdrop.png')}
            style={styles.waterDrop}
            resizeMode="contain"
          />
          <Text style={styles.percentageText}>{percentage}%</Text>
          <Text style={styles.heroSubtitle}>
            {drank.length === 0
              ? 'Ayo mulai minum air sekarang! 🥤'
              : drank.length === TOTAL_BOTTLES
              ? 'Keren! Target hari ini tercapai! 🎉'
              : `Sudah ${drank.length} dari ${TOTAL_BOTTLES} botol — terus semangat!`}
          </Text>
        </View>

        {/* REMINDER CARD */}
        <View style={styles.reminderCard}>
          <Text style={styles.reminderTitle}>⏰ Jadwal Minum Hari Ini</Text>
          <Text style={styles.reminderBody}>
            Mulai jam 05.00 WIB · Setiap 3 jam sekali{'\n'}
            Minimal 5 botol Aqua 600 ml per hari
          </Text>
        </View>

        {/* BOTTLE TRACKER */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🍶 Tap botol yang sudah kamu minum</Text>
          <View style={styles.bottleRow}>
            {Array.from({ length: TOTAL_BOTTLES }).map((_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => toggleBottle(i)}
                style={styles.bottleWrapper}
                activeOpacity={0.7}
              >
                <Image
                  source={require('../assets/bottle.png')}
                  style={[
                    styles.bottleImage,
                    drank.includes(i) && styles.bottleDrank,
                  ]}
                  resizeMode="contain"
                />
                {drank.includes(i) && (
                  <View style={styles.checkBadge}>
                    <Text style={styles.checkIcon}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* PROGRESS BAR */}
        <View style={styles.progressSection}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${percentage}%` }]} />
          </View>
          <Text style={styles.progressLabel}>
            {drank.length} / {TOTAL_BOTTLES} botol
          </Text>
        </View>

        {/* MOTIVASI */}
        <View style={styles.motivasiCard}>
          <Text style={styles.motivasiText}>
            💪 Air putih menjaga fokus, kulit sehat, dan energi sepanjang hari!
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f1f3d',
  },
  scroll: {
    paddingBottom: 40,
  },

  // HEADER
  header: {
    alignItems: 'center',
    paddingTop: 56,
    paddingBottom: 8,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
  },
  dateText: {
    fontSize: 13,
    color: '#7ab8f5',
    marginTop: 4,
  },

  // HERO
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  waterDrop: {
    width: 160,
    height: 160,
  },
  percentageText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#ffffff',
    marginTop: 12,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#a0c8f0',
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 32,
  },

  // REMINDER CARD
  reminderCard: {
    marginHorizontal: 20,
    marginTop: 8,
    backgroundColor: '#1a3560',
    borderRadius: 16,
    padding: 18,
    borderLeftWidth: 4,
    borderLeftColor: '#4da6ff',
  },
  reminderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 6,
  },
  reminderBody: {
    fontSize: 13,
    color: '#a0c8f0',
    lineHeight: 20,
  },

  // BOTTLE TRACKER
  section: {
    marginTop: 28,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7ab8f5',
    marginBottom: 16,
    textAlign: 'center',
  },
  bottleRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  bottleWrapper: {
    alignItems: 'center',
    position: 'relative',
  },
  bottleImage: {
    width: 52,
    height: 90,
    opacity: 0.4,
  },
  bottleDrank: {
    opacity: 1,
    tintColor: '#4da6ff',
  },
  checkBadge: {
    position: 'absolute',
    bottom: -6,
    backgroundColor: '#4da6ff',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },

  // PROGRESS
  progressSection: {
    marginHorizontal: 20,
    marginTop: 28,
  },
  progressBg: {
    height: 10,
    backgroundColor: '#1a3560',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4da6ff',
    borderRadius: 10,
  },
  progressLabel: {
    marginTop: 8,
    textAlign: 'center',
    color: '#7ab8f5',
    fontSize: 13,
  },

  // MOTIVASI
  motivasiCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#1a3560',
    borderRadius: 16,
    padding: 18,
  },
  motivasiText: {
    fontSize: 13,
    color: '#a0c8f0',
    textAlign: 'center',
    lineHeight: 20,
  },
});