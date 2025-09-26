import React, { useState, useEffect } from 'react'; // A importação está correta
import { View, Text, StyleSheet, Image, ImageBackground, TouchableOpacity, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const fundoQG = require('../assets/images/fundo_qg.jpg');

// Dados estáticos para o ranking
const rankingData = [
  { id: 1, name: 'Ser Supremo', score: 9990 },
  { id: 2, name: 'Senhor Humilde', score: 7540 },
  { id: 3, name: 'Larissa', score: 6210 },
  { id: 4, name: 'Lívia', score: 5880 },
  { id: 5, name: 'Marcos', score: 4350 },
];

const MainMenuScreen = () => {
  const navigation = useNavigation();
  // --- CORREÇÃO AQUI ---
  // Estava 'oState', o correto é 'useState'
  const [perfil, setPerfil] = useState({ nome: 'Guardião', imagemUri: null });

  useEffect(() => {
    const carregarPerfil = async () => {
      try {
        const perfilSalvo = await AsyncStorage.getItem('@perfilUsuario');
        if (perfilSalvo !== null) {
          setPerfil(JSON.parse(perfilSalvo));
        }
      } catch (e) {
        Alert.alert('Erro ao Carregar', 'Não foi possível carregar seu perfil.');
      }
    };
    carregarPerfil();
  }, []);

  return (
    <ImageBackground source={fundoQG} style={styles.fundo}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Seção do Perfil do Guardião */}
        <View style={styles.perfilContainer}>
          <Image source={{ uri: perfil.imagemUri }} style={styles.imagemPerfil} />
          <View>
            <Text style={styles.textoBemVindo}>Bem-vindo(a),</Text>
            <Text style={styles.nomeGuardião}>{perfil.nome}</Text>
          </View>
        </View>

        {/* Seção dos Botões de Ação */}
        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('Gameplay')}>
            <Text style={styles.textoBotao}>JOGAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('HowToPlay')}>
            <Text style={styles.textoBotao}>COMO JOGAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('Story')}>
            <Text style={styles.textoBotao}>HISTÓRIA</Text>
          </TouchableOpacity>
        </View>

        {/* Seção do Ranking */}
        <View style={styles.rankingContainer}>
          <Text style={styles.rankingTitle}>🏆 MELHORES GUARDIÕES 🏆</Text>
          {rankingData.map((item, index) => (
            <View key={item.id} style={styles.rankingRow}>
              <Text style={[styles.rankingText, styles.rankingRank]}>#{index + 1}</Text>
              <Text style={[styles.rankingText, styles.rankingName]} numberOfLines={1}>{item.name}</Text>
              <Text style={[styles.rankingText, styles.rankingScore]}>{item.score} pts</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </ImageBackground>
  );
};

// Os estilos continuam os mesmos
const styles = StyleSheet.create({
  fundo: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: 'rgba(0, 20, 0, 0.6)',
    padding: 20,
    alignItems: 'center',
  },
  perfilContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 10,
    borderRadius: 15,
    marginBottom: 40,
  },
  imagemPerfil: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#00FF00',
    marginRight: 15,
  },
  textoBemVindo: {
    color: '#AAA',
    fontSize: 16,
  },
  nomeGuardião: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  menuContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  botao: {
    width: '95%',
    paddingVertical: 15,
    backgroundColor: 'rgba(0, 255, 0, 0.15)',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#00FF00',
    alignItems: 'center',
    marginBottom: 15,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
    textShadowColor: '#00FF00',
    textShadowRadius: 10,
  },
  rankingContainer: {
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 0, 0.5)',
    marginBottom: 20,
  },
  rankingTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 1,
  },
  rankingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  rankingText: {
    color: '#FFF',
    fontSize: 16,
  },
  rankingRank: {
    fontWeight: 'bold',
    color: '#00FF00',
    flex: 0.15,
  },
  rankingName: {
    flex: 0.55,
  },
  rankingScore: {
    fontWeight: 'bold',
    color: '#FFD700',
    flex: 0.3,
    textAlign: 'right',
  },
});

export default MainMenuScreen;