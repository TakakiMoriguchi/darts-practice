import { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface ScoreInputProps {
  onConfirm: (scores: number[]) => void;
  disabled?: boolean;
}

export function ScoreInput({ onConfirm, disabled = false }: ScoreInputProps) {
  const { t } = useTranslation();
  const [scores, setScores] = useState<string[]>(['', '', '']);
  const [currentThrow, setCurrentThrow] = useState<number>(0);

  const dartNumbers = [25, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]; // 25 = BULL

  const handleScoreChange = (index: number, value: string) => {
    if (value === '') {
      const newScores = [...scores];
      newScores[index] = value;
      setScores(newScores);
      return;
    }
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 60) {
      const newScores = [...scores];
      newScores[index] = value;
      setScores(newScores);
    }
  };

  const handleNumberSelect = (number: number, multiplier: 1 | 2 | 3) => {
    const score = number * multiplier;
    if (currentThrow < 3) {
      const newScores = [...scores];
      newScores[currentThrow] = score.toString();
      setScores(newScores);
      setCurrentThrow(currentThrow + 1);
    }
  };

  const handleMiss = () => {
    if (currentThrow < 3) {
      const newScores = [...scores];
      newScores[currentThrow] = '0';
      setScores(newScores);
      setCurrentThrow(currentThrow + 1);
    }
  };

  const handleClear = () => {
    setScores(['', '', '']);
    setCurrentThrow(0);
  };

  const handleConfirm = () => {
    const numericScores = scores.map(s => s === '' ? 0 : parseInt(s, 10));

    if (numericScores.every(s => !isNaN(s) && s >= 0 && s <= 60)) {
      onConfirm(numericScores);
      setScores(['', '', '']);
      setCurrentThrow(0);
    }
  };

  const isValid = scores.every(s => {
    if (s === '') return true;
    const num = parseInt(s, 10);
    return !isNaN(num) && num >= 0 && num <= 60;
  });

  const canConfirm = scores.some(s => s !== '') && isValid && !disabled;

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle" style={styles.title}>
        {t('enterScores')}
      </ThemedText>

      <View style={styles.inputContainer}>
        {scores.map((score, index) => (
          <View key={index} style={styles.throwContainer}>
            <ThemedText style={styles.throwLabel}>
              {t('throw')} {index + 1}
            </ThemedText>
            <TextInput
              style={styles.input}
              value={score}
              onChangeText={(value) => handleScoreChange(index, value)}
              keyboardType="number-pad"
              placeholder="0"
              placeholderTextColor="#999"
              editable={!disabled}
              maxLength={2}
            />
          </View>
        ))}
      </View>

      <ScrollView style={styles.dartBoard} showsVerticalScrollIndicator={false}>
        {dartNumbers.map((number) => (
          <View key={number} style={styles.numberRow}>
            <View style={styles.numberLabelContainer}>
              <ThemedText style={styles.numberLabel}>
                {number === 25 ? t('bull') : number}
              </ThemedText>
            </View>
            {number === 25 ? (
              <TouchableOpacity
                style={[styles.multiplierButton, styles.bullButton]}
                onPress={() => handleNumberSelect(50, 1)}
                disabled={disabled || currentThrow >= 3}
              >
                <ThemedText style={styles.multiplierButtonText}>
                  {t('bull')}!
                </ThemedText>
                <ThemedText style={styles.multiplierScore}>50</ThemedText>
              </TouchableOpacity>
            ) : (
              <View style={styles.multiplierButtons}>
                <TouchableOpacity
                  style={styles.multiplierButton}
                  onPress={() => handleNumberSelect(number, 1)}
                  disabled={disabled || currentThrow >= 3}
                >
                  <ThemedText style={styles.multiplierButtonText}>
                    {t('single')}
                  </ThemedText>
                  <ThemedText style={styles.multiplierScore}>{number}</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.multiplierButton}
                  onPress={() => handleNumberSelect(number, 2)}
                  disabled={disabled || currentThrow >= 3}
                >
                  <ThemedText style={styles.multiplierButtonText}>
                    {t('double')}
                  </ThemedText>
                  <ThemedText style={styles.multiplierScore}>{number * 2}</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.multiplierButton}
                  onPress={() => handleNumberSelect(number, 3)}
                  disabled={disabled || currentThrow >= 3}
                >
                  <ThemedText style={styles.multiplierButtonText}>
                    {t('triple')}
                  </ThemedText>
                  <ThemedText style={styles.multiplierScore}>{number * 3}</ThemedText>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}

        <TouchableOpacity
          style={styles.missButton}
          onPress={handleMiss}
          disabled={disabled || currentThrow >= 3}
        >
          <ThemedText style={styles.missButtonText}>{t('miss')} (0)</ThemedText>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.clearButton]}
          onPress={handleClear}
          disabled={disabled}
        >
          <ThemedText style={styles.clearButtonText}>Clear</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.confirmButton, !canConfirm && styles.confirmButtonDisabled]}
          onPress={handleConfirm}
          disabled={!canConfirm}
        >
          <ThemedText style={styles.confirmButtonText}>{t('confirm')}</ThemedText>
        </TouchableOpacity>
      </View>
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
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
    gap: 12,
  },
  throwContainer: {
    flex: 1,
    alignItems: 'center',
  },
  throwLabel: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.7,
  },
  input: {
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    width: '100%',
    color: '#007AFF',
    backgroundColor: '#fff',
  },
  quickScoresContainer: {
    marginBottom: 16,
  },
  quickScoresLabel: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.7,
  },
  quickScoresButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  quickScoreButton: {
    backgroundColor: '#E8E8E8',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  quickScoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  dartBoard: {
    maxHeight: 300,
    marginBottom: 16,
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  numberLabelContainer: {
    width: 50,
    alignItems: 'center',
  },
  numberLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  multiplierButtons: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  multiplierButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  bullButton: {
    paddingVertical: 14,
  },
  multiplierButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  multiplierScore: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  missButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  missButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#8E8E93',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmButton: {
    flex: 1,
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
