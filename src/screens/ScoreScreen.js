import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const fundo = require('../assets/images/fundo_qg.jpg'); // Vamos reutilizar o fundo do QG

const ScoreScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Recebe a pontuação final enviada pela tela de jogo
  const { finalScore } = route.params || { finalScore: 0 };

  // Calcula o número de itens reciclados
  const itensReciclados = finalScore / 10;

  // Mensagem de feedback baseada na pontuação
  let feedbackMessage = '';
  if (finalScore < 50) {
    feedbackMessage = 'Continue treinando, Guardião!';
  } else if (finalScore < 150) {
    feedbackMessage = 'Bom trabalho! O planeta agradece.';
  } else {
    feedbackMessage = 'Você é uma lenda da reciclagem!';
  }

  return (
    <ImageBackground source={fundo} style={styles.fundo}>
      <View style={styles.container}>
        <Text style={styles.titulo}>RELATÓRIO DA MISSÃO</Text>

        <View style={styles.card}>
          <Text style={styles.label}>PONTUAÇÃO FINAL</Text>
          <Text style={styles.score}>{finalScore}</Text>

          <Text style={styles.label}>ITENS RECICLADOS</Text>
          <Text style={styles.subScore}>{itensReciclados}</Text>

          <Text style={styles.feedback}>{feedbackMessage}</Text>
        </View>

        <View style={styles.botoesContainer}>
          <TouchableOpacity style={styles.botao} onPress={() => navigation.replace('Gameplay')}>
            <Text style={styles.textoBotao}>JOGAR NOVAMENTE</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => navigation.replace('MainMenu')}>
            <Text style={styles.textoBotao}>VOLTAR AO QG</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  fundo: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 20, 0, 0.7)',
    padding: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00FF00', // Verde neon
    marginBottom: 30,
    textShadowColor: '#000',
    textShadowRadius: 10,
  },
  card: {
    width: '90%',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#00FF00',
  },
  label: {
    fontSize: 18,
    color: '#AAA',
    letterSpacing: 1,
  },
  score: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  subScore: {
    fontSize: 32,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 30,
  },
  feedback: {
    fontSize: 18,
    color: '#00FF00',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  botoesContainer: {
    marginTop: 40,
    width: '90%',
  },
  botao: {
    paddingVertical: 15,
    backgroundColor: 'rgba(0, 255, 0, 0.2)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#00FF00',
    alignItems: 'center',
    marginBottom: 15,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ScoreScreen;