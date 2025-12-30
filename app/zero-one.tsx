import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ScoreInput } from '@/components/score-input';
import { ZeroOneState, ZeroOneRound, ZeroOneVariant } from '@/types/game';

export default function ZeroOneScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  const [variant, setVariant] = useState<ZeroOneVariant | null>(null);
  const [gameState, setGameState] = useState<ZeroOneState | null>(null);

  const startGame = (selectedVariant: ZeroOneVariant) => {
    setVariant(selectedVariant);
    setGameState({
      variant: selectedVariant,
      currentRound: 1,
      rounds: [],
      remainingScore: selectedVariant,
      gameCompleted: false,
    });
  };

  const handleScoreConfirm = (scores: number[]) => {
    if (!gameState) return;

    const roundTotal = scores.reduce((sum, score) => sum + score, 0);
    const newRemainingScore = gameState.remainingScore - roundTotal;

    if (newRemainingScore < 0) {
      // Busted!
      Alert.alert(t('busted'), t('bustedMessage'));
      const bustedRound: ZeroOneRound = {
        roundNumber: gameState.currentRound,
        throws: scores,
        total: roundTotal,
        busted: true,
      };
      setGameState({
        ...gameState,
        rounds: [...gameState.rounds, bustedRound],
        currentRound: gameState.currentRound + 1,
      });
      return;
    }

    const newRound: ZeroOneRound = {
      roundNumber: gameState.currentRound,
      throws: scores,
      total: roundTotal,
      busted: false,
    };

    const isGameComplete = newRemainingScore === 0;

    setGameState({
      ...gameState,
      rounds: [...gameState.rounds, newRound],
      remainingScore: newRemainingScore,
      currentRound: gameState.currentRound + 1,
      gameCompleted: isGameComplete,
    });
  };

  const handleNewGame = () => {
    setVariant(null);
    setGameState(null);
  };

  const handleBackToMenu = () => {
    router.back();
  };

  // Variant selection screen
  if (variant === null) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.selectionContent}>
          <ThemedText type="title" style={styles.title}>
            {t('zeroOne')}
          </ThemedText>
          <ThemedText type="subtitle" style={styles.subtitle}>
            {t('selectVariant')}
          </ThemedText>

          <View style={styles.variantButtons}>
            <TouchableOpacity
              style={styles.variantButton}
              onPress={() => startGame(301)}
            >
              <ThemedText style={styles.variantButtonText}>301</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.variantButton}
              onPress={() => startGame(501)}
            >
              <ThemedText style={styles.variantButtonText}>501</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.variantButton}
              onPress={() => startGame(701)}
            >
              <ThemedText style={styles.variantButtonText}>701</ThemedText>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={handleBackToMenu}
          >
            <ThemedText style={[styles.buttonText, styles.secondaryButtonText]}>
              {t('backToMenu')}
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    );
  }

  if (!gameState) return null;

  // Game complete screen
  if (gameState.gameCompleted) {
    return (
      <ThemedView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedText type="title" style={styles.title}>
            {t('gameComplete')}
          </ThemedText>

          <View style={styles.finalScoreContainer}>
            <ThemedText type="subtitle">{variant} Game</ThemedText>
            <ThemedText style={styles.completeText}>✓</ThemedText>
            <ThemedText style={styles.roundsCount}>
              {gameState.rounds.length} {t('round')}s
            </ThemedText>
          </View>

          <View style={styles.roundsHistory}>
            <ThemedText type="subtitle" style={styles.historyTitle}>
              {t('round')} History
            </ThemedText>
            {gameState.rounds.map((round) => (
              <View
                key={round.roundNumber}
                style={[styles.historyRound, round.busted && styles.bustedRound]}
              >
                <ThemedText style={styles.historyRoundNumber}>
                  {t('round')} {round.roundNumber}
                </ThemedText>
                <ThemedText style={styles.historyThrows}>
                  {round.throws.join(' + ')} = {round.total}
                  {round.busted && ' (BUST)'}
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

  // Active game screen
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="title" style={styles.title}>
          {variant} Game
        </ThemedText>

        <View style={styles.scoreBoard}>
          <View style={styles.scoreItem}>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.scoreLabel} numberOfLines={1}>
              {t('round')}
            </ThemedText>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.scoreValue} numberOfLines={1} adjustsFontSizeToFit>
              {gameState.currentRound}
            </ThemedText>
          </View>
          <View style={styles.scoreItem}>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.scoreLabel} numberOfLines={1}>
              {t('remainingScore')}
            </ThemedText>
            <ThemedText lightColor="#FFFFFF" darkColor="#FFFFFF" style={styles.remainingScore} numberOfLines={1} adjustsFontSizeToFit>
              {gameState.remainingScore}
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
              <View
                key={round.roundNumber}
                style={[styles.recentRound, round.busted && styles.bustedRound]}
              >
                <ThemedText style={styles.recentRoundNumber}>
                  {t('round')} {round.roundNumber}
                </ThemedText>
                <ThemedText style={styles.recentThrows}>
                  {round.throws.join(' + ')} = {round.total}
                  {round.busted && ' (BUST)'}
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
  selectionContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 30,
    textAlign: 'center',
  },
  variantButtons: {
    gap: 16,
    marginBottom: 30,
  },
  variantButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  variantButtonText: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 40,
    fontWeight: 'bold',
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
  remainingScore: {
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
  bustedRound: {
    backgroundColor: '#FFCDD2',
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
