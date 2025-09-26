import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  ImageBackground, 
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';

// --- Assets ---
const fundo = require('../assets/images/fundo_recrutamento.jpg');
const iconeCamera = require('../assets/images/icone_camera.png');

const ProfileCreationScreen = () => {
  const navigation = useNavigation();
  const [nome, setNome] = useState('');
  const [imagemUri, setImagemUri] = useState(null);

  // A função agora se chama 'tirarFoto' para ficar mais claro
  const tirarFoto = async () => {
    // 1. MUDANÇA: Pedindo permissão para a CÂMERA
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos da sua permissão para usar a câmera!');
      return;
    }

    // 2. MUDANÇA: Abrindo a CÂMERA em vez da galeria
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1], // Força a imagem a ser um quadrado
      quality: 1,
    });

    if (!result.canceled) {
      setImagemUri(result.assets[0].uri);
    }
  };

  // Função para avançar para o menu principal (continua igual)
  const aceitarMissao = async () => {
    if (!nome.trim() || !imagemUri) {
      Alert.alert('Recrutamento Incompleto', 'Todo Guardião precisa de um nome e uma foto para o crachá!');
      return;
    }
    try {
      const perfilDoUsuario = { nome: nome, imagemUri: imagemUri };
      await AsyncStorage.setItem('@perfilUsuario', JSON.stringify(perfilDoUsuario));
      navigation.replace('MainMenu');
    } catch (e) {
      Alert.alert('Erro ao Salvar', 'Não foi possível salvar seu perfil. Tente novamente.');
    }
  };

  return (
    <ImageBackground source={fundo} style={styles.fundo}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <Text style={styles.titulo}>O PLANETA PRECISA DE VOCÊ</Text>
        <Text style={styles.subtitulo}>Junte-se aos Guardiões da Reciclagem</Text>

        {/* 3. MUDANÇA: O 'onPress' agora chama a nova função 'tirarFoto' */}
        <TouchableOpacity style={styles.caixaDeImagem} onPress={tirarFoto}>
          {imagemUri ? (
            <Image source={{ uri: imagemUri }} style={styles.imagemPerfil} />
          ) : (
            <Image source={iconeCamera} style={styles.iconeCamera} />
          )}
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Digite seu nome de Guardião"
          placeholderTextColor="#aaa"
          value={nome}
          onChangeText={setNome}
        />

        <TouchableOpacity style={styles.botao} onPress={aceitarMissao}>
          <Text style={styles.textoBotao}>ACEITAR A MISSÃO</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

// --- Estilos (continuam os mesmos) ---
const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: {width: -1, height: 1},
    textShadowRadius: 10
  },
  subtitulo: {
    fontSize: 18,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 40,
  },
  caixaDeImagem: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  imagemPerfil: {
    width: '100%',
    height: '100%',
    borderRadius: 75,
  },
  iconeCamera: {
    width: 60,
    height: 60,
    opacity: 0.7,
  },
  input: {
    width: '90%',
    height: 50,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
  botao: {
    width: '90%',
    height: 60,
    backgroundColor: '#28a745',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  textoBotao: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default ProfileCreationScreen;