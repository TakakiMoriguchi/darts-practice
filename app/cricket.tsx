import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CricketInput } from '@/components/cricket-input';
import { CricketState, CricketRound, CricketNumber, CricketHits } from '@/types/game';

const CRICKET_NUMBERS: CricketNumber[] = [20, 19, 18, 17, 16, 15, 25];

export default function CricketScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  const [gameState, setGameState] = useState<CricketState>({
    currentRound: 1,
    rounds: [],
    hits: {
      15: 0,
      16: 0,
      17: 0,
      18: 0,
      19: 0,
      20: 0,
      25: 0,
    },
    gameCompleted: false,
  });

  const handleScoreConfirm = (throws: Array<{ number: CricketNumber; multiplier: 1 | 2 | 3 }>) => {
    const newHits = { ...gameState.hits };

    throws.forEach((throwData) => {
      const currentHits = newHits[throwData.number];
      const newHitCount = Math.min(currentHits + throwData.multiplier, 3);
      newHits[throwData.number] = newHitCount;
    });

    const newRound: CricketRound = {
      roundNumber: gameState.currentRound,
      throws,
    };

    const allClosed = CRICKET_NUMBERS.every((num) => newHits[num] >= 3);

    setGameState({
      ...gameState,
      rounds: [...gameState.rounds, newRound],
      hits: newHits,
      currentRound: gameState.currentRound + 1,
      gameCompleted: allClosed,
    });
  };

  const handleNewGame = () => {
    setGameState({
      currentRound: 1,
      rounds: [],
      hits: {
        15: 0,
        16: 0,
        17: 0,
        18: 0,
        19: 0,
        20: 0,
        25: 0,
      },
      gameCompleted: false,
    });
  };

  const handleBackToMenu = () => {
    router.back();
  };

  const getClosedNumbers = (): CricketNumber[] => {
    return CRICKET_NUMBERS.filter((num) => gameState.hits[num] >= 3);
  };

  const renderHitMarks = (count: number) => {
    const marks = [];
    for (let i = 0; i < 3; i++) {
      if (i < count) {
        marks.push(
          <View key={i} style={styles.hitMark}>
            <ThemedText style={styles.hitMarkText}>✓</ThemedText>
          </View>
        );
      } else {
        marks.push(<View key={i} style={styles.hitMarkEmpty} />);
      }
    }
    return marks;
  };

  if (gameState.gameCompleted) {
    return (
      <ThemedView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedText type="title" style={styles.title}>
            {t('gameComplete')}
          </ThemedText>

          <View style={styles.finalScoreContainer}>
            <ThemedText type="subtitle">{t('cricket')}</ThemedText>
            <ThemedText style={styles.completeText}>✓</ThemedText>
            <ThemedText style={styles.roundsCount}>
              {gameState.rounds.length} {t('round')}s
            </ThemedText>
          </View>

          <View style={styles.finalBoard}>
            <ThemedText type="subtitle" style={styles.boardTitle}>
              Final Board
            </ThemedText>
            {CRICKET_NUMBERS.map((num) => (
              <View key={num} style={styles.finalNumberRow}>
                <ThemedText style={styles.finalNumberText}>
                  {num === 25 ? t('bull') : num}
                </ThemedText>
                <View style={styles.finalHitMarks}>
                  {renderHitMarks(gameState.hits[num])}
                </View>
                <ThemedText style={styles.closedText}>{t('closed')}</ThemedText>
              </View>
            ))}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={handleNewGame}>
              <ThemedText style={styles.buttonText}>{t('newGame')}</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={handleBackToMenu}
            >
              <ThemedText style={[styles.buttonText, styles.secondaryButtonText]}>
                {t('backToMenu')}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="title" style={styles.title}>
          {t('cricket')}
        </ThemedText>

        <View style={styles.board}>
          <View style={styles.boardHeader}>
            <ThemedText style={styles.roundText}>
              {t('round')} {gameState.currentRound}
            </ThemedText>
          </View>

          {CRICKET_NUMBERS.map((num) => {
            const isClosed = gameState.hits[num] >= 3;
            return (
              <View
                key={num}
                style={[styles.numberRow, isClosed && styles.numberRowClosed]}
              >
                <ThemedText style={styles.numberText}>
                  {num === 25 ? t('bull') : num}
                </ThemedText>
                <View style={styles.hitMarks}>
                  {renderHitMarks(gameState.hits[num])}
                </View>
                {isClosed && (
                  <ThemedText style={styles.closedBadge}>{t('closed')}</ThemedText>
                )}
              </View>
            );
          })}
        </View>

        <CricketInput
          onConfirm={handleScoreConfirm}
          closedNumbers={getClosedNumbers()}
        />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  board: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  boardHeader: {
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.3)',
  },
  roundText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  numberRowClosed: {
    opacity: 0.6,
  },
  numberText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    width: 60,
  },
  hitMarks: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  hitMark: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hitMarkText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hitMarkEmpty: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  closedBadge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4CAF50',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  finalScoreContainer: {
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    padding: 30,
    borderRadius: 12,
    marginBottom: 30,
  },
  completeText: {
    fontSize: 64,
    lineHeight: 72,
    color: '#FFFFFF',
    marginTop: 10,
  },
  roundsCount: {
    fontSize: 18,
    lineHeight: 24,
    color: '#FFFFFF',
    marginTop: 10,
  },
  finalBoard: {
    marginBottom: 20,
  },
  boardTitle: {
    marginBottom: 12,
  },
  finalNumberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    gap: 12,
  },
  finalNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    width: 60,
  },
  finalHitMarks: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  closedText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: '#007AFF',
  },
});
