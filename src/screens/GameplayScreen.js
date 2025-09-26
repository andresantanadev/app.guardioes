import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ImageBackground, StatusBar, TouchableOpacity, Dimensions, Image } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import SpawnerSystem from '../core/systems/SpawnerSystem';
import DragSystem from '../core/systems/DragSystem';
import MoveGarbageSystem from '../core/systems/MoveGarbageSystem';
import Lives from '../components/game/Lives';

const { width, height } = Dimensions.get('window');

// Configuração central para as lixeiras e feixes de luz
const BINS_CONFIG = [
  { type: 'plastico', color: 'rgba(255, 0, 0, 0.7)', image: require('../assets/images/lixeira_vermelha.png') },
  { type: 'papel', color: 'rgba(0, 0, 255, 0.7)', image: require('../assets/images/lixeira_azul.png') },
  { type: 'metal', color: 'rgba(255, 255, 0, 0.7)', image: require('../assets/images/lixeira_amarela.png') },
  { type: 'vidro', color: 'rgba(0, 255, 0, 0.7)', image: require('../assets/images/lixeira_verde.png') },
  { type: 'organico', color: 'rgba(139, 69, 19, 0.7)', image: require('../assets/images/lixeira_marrom.png') },
];
const BINS_COUNT = BINS_CONFIG.length;
const BIN_WIDTH = width / BINS_COUNT;

const GameplayScreen = () => {
  const navigation = useNavigation();
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const gameEngineRef = useRef(null);

  // Este hook é a chave para resetar a dificuldade
  // Ele executa UMA VEZ sempre que a tela de jogo é carregada
  useEffect(() => {
    if (gameEngineRef.current) {
      // Envia o evento 'reset' para o SpawnerSystem zerar o tempo de jogo
      gameEngineRef.current.dispatch({ type: 'reset' });
    }
  }, []); // O array vazio [] garante que rode apenas uma vez

  const handleEvent = (e) => {
    switch (e.type) {
      case 'score':
        setScore(currentScore => currentScore + 10);
        break;
      case 'incorrect_drop':
        setLives(currentLives => {
          const newLives = currentLives - 1;
          if (newLives <= 0) {
            setRunning(false); // Para o jogo quando as vidas acabam
          }
          return newLives;
        });
        break;
    }
  };
  
  return (
    <ImageBackground source={require('../assets/images/fundo_gameplay.jpg')} style={styles.background}>
      <StatusBar hidden={true} />

      {/* Renderização das Linhas de Neon */}
      <View style={styles.beamsContainer}>
        {BINS_CONFIG.map((bin, index) => (
          <View key={bin.type} style={[styles.beam, { left: (index * BIN_WIDTH) + (BIN_WIDTH / 2) - 2 }]}>
             <View style={[styles.neonLine, {backgroundColor: bin.color, shadowColor: bin.color}]} />
          </View>
        ))}
      </View>

      {/* Degradê na parte inferior */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.gradient}
      />

      {/* Renderização das Lixeiras */}
      <View style={styles.binsContainer}>
        {BINS_CONFIG.map((bin, index) => (
          <Image 
            key={bin.type} 
            source={bin.image} 
            style={[styles.binImage, { left: index * BIN_WIDTH }]} 
          />
        ))}
      </View>

      <GameEngine
        ref={gameEngineRef}
        style={styles.gameContainer}
        systems={[SpawnerSystem, DragSystem, MoveGarbageSystem]}
        entities={{}}
        running={running}
        onEvent={handleEvent}
      >
        {/* HUD com containers */}
        <View style={styles.hud}>
          <View style={styles.hudBox}>
            <Lives count={lives} />
          </View>
          <View style={styles.hudBox}>
            <Text style={styles.hudText}>PONTOS: {score}</Text>
          </View>
        </View>
      </GameEngine>

      {/* Tela de Game Over */}
      {!running && (
        <View style={styles.gameOverContainer}>
          <Text style={styles.gameOverText}>FIM DE JOGO</Text>
          <Text style={styles.gameOverScore}>Sua pontuação: {score}</Text>
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => navigation.replace('Score', { finalScore: score })}
          >
            <Text style={styles.buttonText}>VER RELATÓRIO</Text>
          </TouchableOpacity>
        </View>
      )}
    </ImageBackground>
  );
};

// Estilos
const styles = StyleSheet.create({
  background: { flex: 1 },
  gameContainer: { flex: 1, backgroundColor: 'transparent' },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: height * 0.4,
    zIndex: 1,
  },
  beamsContainer: {
    position: 'absolute',
    flexDirection: 'row',
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  beam: {
    position: 'absolute',
    width: 4,
    height: '100%',
  },
  neonLine: {
    width: '100%',
    height: '100%',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  binsContainer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    width: '100%',
    height: 120,
    zIndex: 2,
  },
  binImage: {
    position: 'absolute',
    bottom: 0,
    width: BIN_WIDTH,
    height: 100,
    resizeMode: 'contain',
  },
  hud: {
    position: 'absolute',
    top: 30,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  hudBox: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  hudText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  gameOverContainer: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
    zIndex: 20,
  },
  gameOverText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'red',
    textShadowColor: 'black',
    textShadowRadius: 10,
  },
  gameOverScore: {
    fontSize: 24,
    color: 'white',
    marginBottom: 40,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    backgroundColor: '#28a745',
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GameplayScreen;