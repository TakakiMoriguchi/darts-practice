import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { CricketNumber } from '@/types/game';

interface CricketThrow {
  number: CricketNumber | null;
  multiplier: 1 | 2 | 3;
}

interface CricketInputProps {
  onConfirm: (throws: Array<{ number: CricketNumber; multiplier: 1 | 2 | 3 }>) => void;
  disabled?: boolean;
  closedNumbers: CricketNumber[];
}

export function CricketInput({ onConfirm, disabled = false, closedNumbers }: CricketInputProps) {
  const { t } = useTranslation();
  const [throws, setThrows] = useState<CricketThrow[]>([
    { number: null, multiplier: 1 },
    { number: null, multiplier: 1 },
    { number: null, multiplier: 1 },
  ]);

  const cricketNumbers: CricketNumber[] = [15, 16, 17, 18, 19, 20, 25];

  const handleNumberSelect = (throwIndex: number, number: CricketNumber) => {
    const newThrows = [...throws];
    newThrows[throwIndex].number = number;
    setThrows(newThrows);
  };

  const handleMultiplierSelect = (throwIndex: number, multiplier: 1 | 2 | 3) => {
    const newThrows = [...throws];
    newThrows[throwIndex].multiplier = multiplier;
    setThrows(newThrows);
  };

  const handleMiss = (throwIndex: number) => {
    const newThrows = [...throws];
    newThrows[throwIndex] = { number: null, multiplier: 1 };
    setThrows(newThrows);
  };

  const handleConfirm = () => {
    const validThrows = throws
      .filter(t => t.number !== null)
      .map(t => ({ number: t.number!, multiplier: t.multiplier }));

    onConfirm(validThrows);
    setThrows([
      { number: null, multiplier: 1 },
      { number: null, multiplier: 1 },
      { number: null, multiplier: 1 },
    ]);
  };

  const canConfirm = throws.some(t => t.number !== null) && !disabled;

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle" style={styles.title}>
        {t('enterScores')}
      </ThemedText>

      <View style={styles.throwsContainer}>
        {throws.map((throwData, index) => (
          <View key={index} style={styles.throwSection}>
            <ThemedText style={styles.throwLabel}>
              {t('throw')} {index + 1}
            </ThemedText>

            <View style={styles.numberButtons}>
              {cricketNumbers.map((num) => {
                const isClosed = closedNumbers.includes(num);
                return (
                  <TouchableOpacity
                    key={num}
                    style={[
                      styles.numberButton,
                      throwData.number === num && styles.numberButtonSelected,
                      isClosed && styles.numberButtonClosed,
                    ]}
                    onPress={() => handleNumberSelect(index, num)}
                    disabled={disabled}
                  >
                    <ThemedText
                      style={[
                        styles.numberButtonText,
                        throwData.number === num && styles.numberButtonTextSelected,
                      ]}
                    >
                      {num === 25 ? t('bull') : num}
                    </ThemedText>
                  </TouchableOpacity>
                );
              })}
              <TouchableOpacity
                style={[
                  styles.numberButton,
                  styles.missButton,
                  throwData.number === null && styles.numberButtonSelected,
                ]}
                onPress={() => handleMiss(index)}
                disabled={disabled}
              >
                <ThemedText
                  style={[
                    styles.numberButtonText,
                    throwData.number === null && styles.numberButtonTextSelected,
                  ]}
                >
                  {t('miss')}
                </ThemedText>
              </TouchableOpacity>
            </View>

            {throwData.number !== null && throwData.number !== 25 && (
              <View style={styles.multiplierButtons}>
                {[1, 2, 3].map((mult) => (
                  <TouchableOpacity
                    key={mult}
                    style={[
                      styles.multiplierButton,
                      throwData.multiplier === mult && styles.multiplierButtonSelected,
                    ]}
                    onPress={() => handleMultiplierSelect(index, mult as 1 | 2 | 3)}
                    disabled={disabled}
                  >
                    <ThemedText
                      style={[
                        styles.multiplierButtonText,
                        throwData.multiplier === mult && styles.multiplierButtonTextSelected,
                      ]}
                    >
                      {mult === 1 ? t('single') : mult === 2 ? t('double') : t('triple')}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.confirmButton, !canConfirm && styles.confirmButtonDisabled]}
        onPress={handleConfirm}
        disabled={!canConfirm}
      >
        <ThemedText style={styles.confirmButtonText}>{t('confirm')}</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
  throwsContainer: {
    gap: 20,
    marginBottom: 16,
  },
  throwSection: {
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingBottom: 16,
  },
  throwLabel: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '600',
  },
  numberButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  numberButton: {
    backgroundColor: '#E8E8E8',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    minWidth: 50,
    alignItems: 'center',
  },
  numberButtonSelected: {
    backgroundColor: '#007AFF',
  },
  numberButtonClosed: {
    opacity: 0.5,
  },
  missButton: {
    backgroundColor: '#FFCDD2',
  },
  numberButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  numberButtonTextSelected: {
    color: '#FFFFFF',
  },
  multiplierButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  multiplierButton: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  multiplierButtonSelected: {
    backgroundColor: '#007AFF',
  },
  multiplierButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
  },
  multiplierButtonTextSelected: {
    color: '#FFFFFF',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    backgroundColor: '#CCC',
    opacity: 0.5,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
