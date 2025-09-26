import { Dimensions } from 'react-native';

const { height } = Dimensions.get('window');
const BINS_AREA_HEIGHT = 120; // Altura da área das lixeiras na parte inferior

// A ordem aqui DEVE ser a mesma da tela de jogo!
const BINS_ORDER = ['plastico', 'papel', 'metal', 'vidro', 'organico'];

const MoveGarbageSystem = (entities, { time, dispatch }) => {
  for (const id in entities) {
    if (id.startsWith('garbage_')) {
      const entity = entities[id];

      // Move a entidade para baixo se não estiver sendo arrastada
      if (!entity.isBeingDragged) {
        entity.position[1] += entity.ySpeed;
      }

      // Verifica a colisão QUANDO o lixo chega na área das lixeiras
      if (entity.position[1] > height - BINS_AREA_HEIGHT) {
        const correctLaneIndex = BINS_ORDER.findIndex(type => type === entity.type);
        
        if (entity.currentLane === correctLaneIndex) {
          // ACERTOU!
          dispatch({ type: 'score' });
        } else {
          // ERROU!
          dispatch({ type: 'incorrect_drop' });
        }
        
        // Remove a entidade após a verificação
        delete entities[id];
      }
    }
  }
  return entities;
};

export default MoveGarbageSystem;