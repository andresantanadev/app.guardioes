import { Dimensions } from 'react-native';
import Garbage from '../../components/game/Garbage';

const { width } = Dimensions.get('window');
const BINS_COUNT = 5;
const BIN_WIDTH = width / BINS_COUNT;
const GARBAGE_SIZE = 60;
const garbageTypes = ['plastico', 'papel', 'metal', 'vidro', 'organico'];

let totalGameTime = 0; // Segundos totais de jogo
let spawnTimer = 0;

const difficultyLevels = [
  { level: 1, time: 0,    ySpeed: 2,   spawnInterval: 2000 },
  { level: 2, time: 20,   ySpeed: 2.5, spawnInterval: 1700 },
  { level: 3, time: 40,   ySpeed: 3,   spawnInterval: 1400 },
  { level: 4, time: 60,   ySpeed: 3.5, spawnInterval: 1100 },
  { level: 5, time: 90,   ySpeed: 4,   spawnInterval: 900  },
];

const SpawnerSystem = (entities, { time, dispatch }) => {
  // --- LÓGICA DE RESET ---
  // Se receber um evento do tipo 'reset' da tela de jogo...
  if (time.events?.find(e => e.type === 'reset')) {
    totalGameTime = 0; // ZERA o tempo total de jogo
    spawnTimer = 0;    // ZERA o timer de criação de lixo
    // Remove todos os lixos que possam ter sobrado de um jogo anterior
    Object.keys(entities).forEach(key => {
        if (key.startsWith('garbage_')) delete entities[key];
    });
    return entities; // Para a execução deste ciclo para começar do zero no próximo
  }
  // --- FIM DA LÓGICA DE RESET ---

  totalGameTime += time.delta / 1000;
  spawnTimer += time.delta;

  const currentDifficulty = difficultyLevels.slice().reverse().find(level => totalGameTime >= level.time);

  const createGarbage = (laneIndex) => {
    const randomTypeIndex = Math.floor(Math.random() * garbageTypes.length);
    const garbageType = garbageTypes[randomTypeIndex];
    const spawnX = (laneIndex * BIN_WIDTH) + (BIN_WIDTH / 2) - (GARBAGE_SIZE / 2);
    const newGarbageId = `garbage_${new Date().getTime()}_${laneIndex}`;
    
    entities[newGarbageId] = {
      type: garbageType,
      position: [spawnX, -GARBAGE_SIZE],
      size: GARBAGE_SIZE,
      ySpeed: currentDifficulty.ySpeed,
      currentLane: laneIndex,
      renderer: Garbage,
    };
  };

  if (spawnTimer > currentDifficulty.spawnInterval) {
    spawnTimer = 0;
    
    const randomLane1 = Math.floor(Math.random() * BINS_COUNT);
    createGarbage(randomLane1);

    if (currentDifficulty.level >= 4 && Math.random() < 0.3) {
      let randomLane2 = Math.floor(Math.random() * BINS_COUNT);
      while (randomLane2 === randomLane1) {
        randomLane2 = Math.floor(Math.random() * BINS_COUNT);
      }
      createGarbage(randomLane2);
    }
  }

  return entities;
};

export default SpawnerSystem;