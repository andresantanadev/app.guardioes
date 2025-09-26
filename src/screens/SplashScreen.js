import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, StatusBar, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat, 
  withSequence, 
  Easing 
} from 'react-native-reanimated';

// Nossos assets 2D
const logoImage = require('../assets/images/logo.png');
const earthHologramImage = require('../assets/images/hologram_earth.png');

const { height } = Dimensions.get('window');

const SplashScreen = () => {
  const navigation = useNavigation();
  const timeoutRef = useRef(null);

  // --- Valores Animados ---
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.9);
  
  // Animações para o holograma da Terra
  const earthOpacity = useSharedValue(0);
  const earthScale = useSharedValue(1);

  // Animações para o glitch
  const glitchTranslateX = useSharedValue(0);
  const glitchTranslateY = useSharedValue(0);

  // --- Estilos Animados ---
  const animatedLogoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));
  
  const animatedEarthStyle = useAnimatedStyle(() => ({
    opacity: earthOpacity.value,
    transform: [{ scale: earthScale.value }],
  }));
  
  const animatedGlitchContainerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: glitchTranslateX.value },
      { translateY: glitchTranslateY.value },
    ],
  }));

  // --- Lógica da Animação ---
  useEffect(() => {
    // Animação do Holograma da Terra (aparece primeiro)
    earthOpacity.value = withSequence(
      withTiming(0.7, { duration: 500 }), // Aparece
      withRepeat( // Começa a piscar/pulsar
        withSequence(
          withTiming(0.4, { duration: 1500, easing: Easing.inOut(Easing.quad) }),
          withTiming(0.7, { duration: 1500, easing: Easing.inOut(Easing.quad) })
        ),
      -1, true)
    );
    earthScale.value = withRepeat(
        withSequence(
          withTiming(1.02, { duration: 2000, easing: Easing.inOut(Easing.quad) }),
          withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.quad) })
        ),
      -1, true);

    // Animação do Logo (aparece um pouco depois)
    logoOpacity.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.exp) });
    logoScale.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.exp) });

    // Lógica para o efeito de Glitch (continua a mesma)
    const triggerGlitch = () => {
      const glitchAmount = 4;
      glitchTranslateX.value = withSequence(
        withTiming((Math.random() - 0.5) * glitchAmount, { duration: 20 }),
        withTiming(0, { duration: 20 })
      );
      const nextGlitchTime = 200 + Math.random() * 500;
      timeoutRef.current = setTimeout(triggerGlitch, nextGlitchTime);
    };
    
    // Inicia o primeiro glitch depois de 1 segundo
    setTimeout(triggerGlitch, 1000);

    // Navegação após 4 segundos
    const navigationTimer = setTimeout(() => {
      navigation.replace('ProfileCreation'); 
    }, 4000); 

    return () => {
      clearTimeout(navigationTimer);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []); // Dependências removidas para simplificar, pois não são redefinidas

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Container principal que sofrerá o glitch */}
      <Animated.View style={[styles.glitchContainer, animatedGlitchContainerStyle]}>
        
        {/* Holograma da Terra animado (atrás do logo) */}
        <Animated.Image source={earthHologramImage} style={[styles.earthHologram, animatedEarthStyle]} />
        
        {/* O logo animado */}
        <Animated.Image source={logoImage} style={[styles.logo, animatedLogoStyle]} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    overflow: 'hidden',
  },
  glitchContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  earthHologram: {
    position: 'absolute',
    width: '110%', // Um pouco maior que a tela para dar profundidade
    height: '110%',
    resizeMode: 'contain',
  },
  logo: {
    width: '80%',
    height: 150,
    resizeMode: 'contain',
  },
});

export default SplashScreen;