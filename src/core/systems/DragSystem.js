import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const BINS_COUNT = 5;
const BIN_WIDTH = width / BINS_COUNT;

const isPointInside = (point, entity) => {
  const { position, size } = entity;
  return (
    point.x > position[0] && point.x < position[0] + size &&
    point.y > position[1] && point.y < position[1] + size
  );
};

const DragSystem = (entities, { touches }) => {
  const startTouches = touches.filter(t => t.type === 'start');
  if (startTouches.length > 0) {
    const touchPoint = { x: startTouches[0].event.pageX, y: startTouches[0].event.pageY };
    for (const id in entities) {
      if (id.startsWith('garbage_') && isPointInside(touchPoint, entities[id])) {
        entities[id].isBeingDragged = true;
      }
    }
  }

  const moveTouches = touches.filter(t => t.type === 'move');
  if (moveTouches.length > 0) {
    for (const id in entities) {
      if (id.startsWith('garbage_') && entities[id].isBeingDragged) {
        const entity = entities[id];
        // Move apenas na horizontal (eixo X)
        entity.position[0] = moveTouches[0].event.pageX - entity.size / 2;
      }
    }
  }

  const endTouches = touches.filter(t => t.type === 'end');
  if (endTouches.length > 0) {
    for (const id in entities) {
      if (id.startsWith('garbage_') && entities[id].isBeingDragged) {
        const entity = entities[id];
        entity.isBeingDragged = false;

        // Ao soltar, calcula a nova coluna e "encaixa" o lixo nela
        const dropX = endTouches[0].event.pageX;
        const newLaneIndex = Math.floor(dropX / BIN_WIDTH);
        entity.currentLane = newLaneIndex;
        entity.position[0] = (newLaneIndex * BIN_WIDTH) + (BIN_WIDTH / 2) - (entity.size / 2);
      }
    }
  }

  return entities;
};

export default DragSystem;