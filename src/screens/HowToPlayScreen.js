import React from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const fundo = require('../assets/images/fundo_qg.jpg');

const binImages = {
  plastico: require('../assets/images/lixeira_vermelha.png'),
  papel: require('../assets/images/lixeira_azul.png'),
  metal: require('../assets/images/lixeira_amarela.png'),
  vidro: require('../assets/images/lixeira_verde.png'),
  organico: require('../assets/images/lixeira_marrom.png'),
};

const garbageImages = {
  plastico: require('../assets/images/lixo_plastico.png'),
  papel: require('../assets/images/lixo_papel.png'),
  metal: require('../assets/images/lixo_metal.png'),
  vidro: require('../assets/images/lixo_vidro.png'),
  organico: require('../assets/images/lixo_organico.png'),
};

const HowToPlayScreen = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground source={fundo} style={styles.fundo}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.mainTitle}>COMO JOGAR</Text>
          {/* Seções de texto continuam iguais */}
          <View style={styles.section}>
            <Text style={styles.title}>🎯 OBJETIVO</Text>
            <Text style={styles.text}>
              Sua missão é simples, Guardião: lixos recicláveis cairão pela tela. Organize-os na coluna correta antes que cheguem às lixeiras!
            </Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.title}>👆 CONTROLES</Text>
            <Text style={styles.text}>
              Toque e arraste um item para a esquerda ou direita para movê-lo entre as colunas. A decisão final só acontece quando o lixo alcança a lixeira!
            </Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.title}>🗑️ TIPOS DE LIXO</Text>
            {Object.keys(binImages).map(type => (
              <View key={type} style={styles.itemRow}>
                <Image source={garbageImages[type]} style={styles.icon} />
                <Text style={styles.arrow}>➡️</Text>
                <Image source={binImages[type]} style={styles.icon} />
              </View>
            ))}
          </View>
        </ScrollView>
        
        {/* --- CORREÇÃO DO BOTÃO --- */}
        {/* 1. Adicionamos uma View "wrapper" para centralizar */}
        <View style={styles.buttonWrapper}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>VOLTAR</Text>
          </TouchableOpacity>
        </View>
        {/* --- FIM DA CORREÇÃO --- */}

      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  fundo: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 20, 0, 0.8)',
    padding: 20,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00FF00',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  section: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 0, 0.5)',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#DDD',
    lineHeight: 24,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  icon: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  arrow: {
    fontSize: 24,
    color: '#FFF',
  },
  
  // --- CORREÇÃO DOS ESTILOS DO BOTÃO ---
  // 2. Criamos o estilo para o wrapper
  buttonWrapper: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center', // Centraliza o filho (o botão) horizontalmente
  },
  // 3. Simplificamos o estilo do botão
  backButton: {
    width: '80%', // O botão em si continua com 80% da largura da tela
    padding: 15,
    backgroundColor: '#28a745',
    borderRadius: 10,
    alignItems: 'center',
  },
  // --- FIM DA CORREÇÃO ---

  backButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HowToPlayScreen;