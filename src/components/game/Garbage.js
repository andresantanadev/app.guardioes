import React from 'react';
import { Image } from 'react-native';

// Um mapa que conecta o "tipo" do lixo ao seu arquivo de imagem
const garbageImages = {
  plastico: require('../../assets/images/lixo_plastico.png'),
  papel: require('../../assets/images/lixo_papel.png'),
  metal: require('../../assets/images/lixo_metal.png'),
  vidro: require('../../assets/images/lixo_vidro.png'),
  organico: require('../../assets/images/lixo_organico.png'),
};

const Garbage = ({ position, size, type }) => {
  const imageSource = garbageImages[type];

  return (
    <Image
      source={imageSource}
      style={{
        position: 'absolute',
        left: position[0],
        top: position[1],
        width: size,
        height: size,
        resizeMode: 'contain',
      }}
    />
  );
};

export default Garbage;