import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ScoreInput } from '@/components/score-input';
import { CountUpState, CountUpRound } from '@/types/game';

const TOTAL_ROUNDS = 8;

export default function CountUpScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  const [gameState, setGameState] = useState<CountUpState>({
    currentRound: 1,
    totalRounds: TOTAL_ROUNDS,
    rounds: [],
    totalScore: 0,
    gameCompleted: false,
  });

  const handleScoreConfirm = (scores: number[]) => {
    const roundTotal = scores.reduce((sum, score) => sum + score, 0);
    const newRound: CountUpRound = {
      roundNumber: gameState.currentRound,
      throws: scores,
      total: roundTotal,
    };

    const newTotalScore = gameState.totalScore + roundTotal;
    const isLastRound = gameState.currentRound >= TOTAL_ROUNDS;

    setGameState({
      ...gameState,
      rounds: [...gameState.rounds, newRound],
      totalScore: newTotalScore,
      currentRound: gameState.currentRound + 1,
      gameCompleted: isLastRound,
    });
  };

  const handleNewGame = () => {
    setGameState({
      currentRound: 1,
      totalRounds: TOTAL_ROUNDS,
      rounds: [],
      totalScore: 0,
      gameCompleted: false,
    });
  };

  const handleBackToMenu = () => {
    router.back();
  };

  if (gameState.gameCompleted) {
    return (
      <ThemedView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedText type="title" style={styles.title}>
            {t('gameComplete')}
          </ThemedText>

          <View style={styles.finalScoreContainer}>
            <ThemedText type="subtitle">{t('finalScore')}</ThemedText>
            <ThemedText style={styles.finalScore}>{gameState.totalScore}</ThemedText>
          </View>

          <View style={styles.roundsHistory}>
            <ThemedText type="subtitle" style={styles.historyTitle}>
              {t('round')} History
            </ThemedText>
            {gameState.rounds.map((round) => (
              <View key={round.roundNumber} style={styles.historyRound}>
                <ThemedText style={styles.historyRoundNumber}>
                  {t('round')} {round.roundNumber}
                </ThemedText>
                <ThemedText style={styles.historyThrows}>
                  {round.throws.join(' + ')} = {round.total}
                </ThemedText>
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
          {t('countUp')}
        </ThemedText>

        <View style={styles.scoreBoard}>
          <View style={styles.scoreItem}>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.scoreLabel} numberOfLines={1}>
              {t('round')}
            </ThemedText>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.scoreValue} numberOfLines={1} adjustsFontSizeToFit>
              {gameState.currentRound} / {TOTAL_ROUNDS}
            </ThemedText>
          </View>
          <View style={styles.scoreItem}>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.scoreLabel} numberOfLines={1}>
              {t('totalScore')}
            </ThemedText>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.scoreValue} numberOfLines={1} adjustsFontSizeToFit>
              {gameState.totalScore}
            </ThemedText>
          </View>
        </View>

        <ScoreInput onConfirm={handleScoreConfirm} />

        {gameState.rounds.length > 0 && (
          <View style={styles.recentRounds}>
            <ThemedText type="subtitle" style={styles.recentTitle}>
              Recent {t('round')}s
            </ThemedText>
            {gameState.rounds.slice(-3).reverse().map((round) => (
              <View key={round.roundNumber} style={styles.recentRound}>
                <ThemedText style={styles.recentRoundNumber}>
                  {t('round')} {round.roundNumber}
                </ThemedText>
                <ThemedText style={styles.recentThrows}>
                  {round.throws.join(' + ')} = {round.total}
                </ThemedText>
              </View>
            ))}
          </View>
        )}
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
  scoreBoard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    gap: 10,
  },
  scoreItem: {
    flex: 1,
    alignItems: 'center',
    minWidth: 0,
  },
  scoreLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    width: '100%',
    textAlign: 'center',
  },
  recentRounds: {
    marginTop: 20,
  },
  recentTitle: {
    marginBottom: 12,
  },
  recentRound: {
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recentRoundNumber: {
    fontWeight: '600',
    color: '#333',
  },
  recentThrows: {
    color: '#666',
  },
  finalScoreContainer: {
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    padding: 30,
    borderRadius: 12,
    marginBottom: 30,
  },
  finalScore: {
    fontSize: 64,
    lineHeight: 72,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
  },
  roundsHistory: {
    marginBottom: 20,
  },
  historyTitle: {
    marginBottom: 12,
  },
  historyRound: {
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyRoundNumber: {
    fontWeight: '600',
    color: '#333',
  },
  historyThrows: {
    color: '#666',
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
