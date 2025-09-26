import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

// Você vai precisar de um ícone de coração salvo em /src/assets/images/
const heartIcon = require('../../assets/images/icone_coracao.png');

const Lives = ({ count }) => {
  const hearts = Array.from({ length: count }, (_, i) => (
    <Image key={i} source={heartIcon} style={styles.heart} />
  ));

  return <View style={styles.container}>{hearts}</View>;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  heart: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginHorizontal: 2,
  },
});

export default Lives;