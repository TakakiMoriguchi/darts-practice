import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);

  const gameMode = [
    { id: 'countUp', label: t('countUp'), route: '/count-up' },
    { id: 'zeroOne', label: t('zeroOne'), route: '/zero-one' },
    { id: 'cricket', label: t('cricket'), route: '/cricket' },
  ];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ja', label: '日本語' },
    { code: 'es', label: 'Español' },
  ];

  const handleGameModeSelect = (route: string) => {
    router.push(route as any);
  };

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    setCurrentLanguage(languageCode);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.emoji}>🎯</ThemedText>
      <ThemedText type="title" style={styles.title}>
        {t('appName')}
      </ThemedText>
      <ThemedText type="subtitle" style={styles.subtitle}>
        {t('selectGameMode')}
      </ThemedText>

      <View style={styles.buttonContainer}>
        {gameMode.map((mode) => (
          <TouchableOpacity
            key={mode.id}
            style={styles.button}
            onPress={() => handleGameModeSelect(mode.route)}
            activeOpacity={0.7}
          >
            <ThemedText type="defaultSemiBold" style={styles.buttonText}>
              {mode.label}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.languageSelector}>
        <ThemedText style={styles.languageLabel}>Language:</ThemedText>
        <View style={styles.languageButtons}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.languageButton,
                currentLanguage === lang.code && styles.languageButtonActive,
              ]}
              onPress={() => handleLanguageChange(lang.code)}
              activeOpacity={0.7}
            >
              <ThemedText
                style={[
                  styles.languageButtonText,
                  currentLanguage === lang.code && styles.languageButtonTextActive,
                ]}
              >
                {lang.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 80,
    lineHeight: 90,
    marginBottom: 20,
    textAlign: 'center',
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
    gap: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  languageSelector: {
    marginTop: 40,
    alignItems: 'center',
  },
  languageLabel: {
    fontSize: 14,
    marginBottom: 12,
    opacity: 0.7,
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  languageButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    backgroundColor: 'transparent',
  },
  languageButtonActive: {
    backgroundColor: '#007AFF',
  },
  languageButtonText: {
    fontSize: 14,
    color: '#007AFF',
  },
  languageButtonTextActive: {
    color: '#FFFFFF',
  },
});
