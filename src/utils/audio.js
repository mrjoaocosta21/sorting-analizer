// utils/audio.js

let audioCtx = null;

// Garante que o AudioContext seja inicializado após uma interação do usuário
const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

/**
 * Toca uma nota curta baseada no valor da barra
 * @param {number} value - O valor do elemento
 * @param {number} maxValue - O maior valor do array
 * @param {string} type - 'sine' (suave), 'triangle' (suave/brilhante) ou 'square' (8-bit)
 */
export const playNote = (value, maxValue, type = 'sine') => {
  try {
    const ctx = getAudioContext();

    // 1. Mapeia o valor para uma frequencia entre 200Hz (grave) e 800Hz (agudo)
    const minFreq = 200;
    const maxFreq = 800;
    const frequency = minFreq + (value / maxValue) * (maxFreq - minFreq);

    // 2. Cria o Oscilador (Gerador de Onda) e o Nó de Volume (Gain)
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    // 3. Configura o Envelope de Volume (Ataque e Decaimento rápido)
    const now = ctx.currentTime;
    const duration = 0.05; // 50 milissegundos
    
    gainNode.gain.setValueAtTime(0.08, now); // Volume max baixo (8%) para nao estourar o som
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // 4. Conecta os nós: Oscilador -> Gain -> Alto-falante
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    // 5. Inicia e para o tom
    osc.start(now);
    osc.stop(now + duration);
  } catch (e) {
    // Silencia erros caso o navegador bloqueie o autoplay
  }
};