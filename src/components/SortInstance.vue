<!-- components/SortInstance.vue -->
<script setup>
import { ref, watch, onUnmounted } from 'vue';
import VisualizerCanvas from './VisualizerCanvas.vue';
import { 
  bubbleSortGenerator, 
  quickSortGenerator, 
  mergeSortGenerator 
} from '../utils/algorithms';
import { playNote } from '../utils/audio'; // Import do áudio adicionado!

const props = defineProps({
  initialArray: { type: Array, required: true },
  isGlobalRunning: { type: Boolean, default: false },
  speed: { type: Number, default: 50 }
});

const emit = defineEmits(['finished']);

const algorithms = {
  bubble: { name: 'Bubble Sort', fn: bubbleSortGenerator, complexity: 'O(n²)' },
  quick: { name: 'Quick Sort', fn: quickSortGenerator, complexity: 'O(n log n)' },
  merge: { name: 'Merge Sort', fn: mergeSortGenerator, complexity: 'O(n log n)' }
};

const selectedAlgo = ref('quick');
const isMuted = ref(false); // Toggle do áudio

const array = ref([...props.initialArray]);
const comparing = ref([]);
const swapping = ref([]);
const sorted = ref([]);
const pivot = ref(null);

const comparisons = ref(0);
const swaps = ref(0);
const elapsedTime = ref(0);
const isFinished = ref(false);

let stepIterator = null;
let timerInterval = null;
let startTime = 0;

// Arpejo de vitória
const playVictorySweep = async () => {
  if (isMuted.value) return;
  const maxValue = Math.max(...array.value, 1);
  const n = array.value.length;

  for (let i = 0; i < n; i++) {
    playNote(array.value[i], maxValue, 'sine');
    await new Promise((resolve) => setTimeout(resolve, Math.max(5, 300 / n)));
  }
};

const reset = () => {
  array.value = [...props.initialArray];
  comparing.value = [];
  swapping.value = [];
  sorted.value = [];
  pivot.value = null;
  comparisons.value = 0;
  swaps.value = 0;
  elapsedTime.value = 0;
  isFinished.value = false;
  
  const genFunc = algorithms[selectedAlgo.value].fn;
  stepIterator = genFunc(array.value);
};

const nextStep = () => {
  if (!stepIterator || isFinished.value) return false;

  const { value, done } = stepIterator.next();
  if (done) {
    isFinished.value = true;
    clearInterval(timerInterval);
    playVictorySweep(); // Toca a música ao finalizar
    emit('finished', selectedAlgo.value);
    return false;
  }

  array.value = value.arr;
  comparing.value = value.comparing || [];
  swapping.value = value.swapping || [];
  sorted.value = value.sorted || [];
  pivot.value = value.pivot !== undefined ? value.pivot : null;

  // Lógica do Som nas trocas/comparações
  if (!isMuted.value) {
    const maxValue = Math.max(...array.value, 1);
    if (swapping.value.length > 0) {
      playNote(array.value[swapping.value[0]], maxValue, 'triangle');
    } else if (comparing.value.length > 0) {
      playNote(array.value[comparing.value[0]], maxValue, 'sine');
    }
  }

  if (value.comparing?.length > 0) comparisons.value++;
  if (value.swapping?.length > 0) swaps.value++;

  return true;
};

const runAnimation = async () => {
  if (!startTime) startTime = performance.now() - elapsedTime.value;
  
  timerInterval = setInterval(() => {
    elapsedTime.value = Math.floor(performance.now() - startTime);
  }, 10);

  while (props.isGlobalRunning && !isFinished.value) {
    const hasMore = nextStep();
    if (!hasMore) break;
    await new Promise((resolve) => setTimeout(resolve, 101 - props.speed));
  }
};

watch(() => props.isGlobalRunning, (running) => {
  if (running && !isFinished.value) {
    runAnimation();
  } else {
    clearInterval(timerInterval);
    startTime = 0;
  }
});

watch(() => props.initialArray, reset, { deep: true, immediate: true });
watch(selectedAlgo, reset);

onUnmounted(() => clearInterval(timerInterval));
</script>

<template>
  <div class="sort-card">
    <div class="card-header">
      <select v-model="selectedAlgo" :disabled="props.isGlobalRunning">
        <option v-for="(algo, key) in algorithms" :key="key" :value="key">
          {{ algo.name }} ({{ algo.complexity }})
        </option>
      </select>
      
      <button class="btn-mute" @click="isMuted = !isMuted">
        {{ isMuted ? '🔇 Mute' : '🔊 Som' }}
      </button>

      <span v-if="isFinished" class="badge-done">Concluído!</span>
    </div>

    <VisualizerCanvas 
      :array="array"
      :comparing="comparing"
      :swapping="swapping"
      :sorted="sorted"
      :pivot="pivot"
    />

    <div class="metrics-grid">
      <div class="metric-item">
        <span class="label">Tempo:</span>
        <span class="value">{{ (elapsedTime / 1000).toFixed(2) }}s</span>
      </div>
      <div class="metric-item">
        <span class="label">Comparações:</span>
        <span class="value">{{ comparisons }}</span>
      </div>
      <div class="metric-item">
        <span class="label">Trocas / Acessos:</span>
        <span class="value">{{ swaps }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sort-card {
  background-color: #1e293b;
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border: 1px solid #334155;
  color: white;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
select {
  background-color: #0f172a;
  color: white;
  border: 1px solid #475569;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
}
.btn-mute {
  background-color: #334155;
  color: white;
  border: 1px solid #475569;
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
}
.badge-done {
  background-color: #22c55e;
  color: #022c22;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-weight: bold;
  font-size: 0.85rem;
}
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  background-color: #0f172a;
  padding: 0.75rem;
  border-radius: 6px;
  text-align: center;
}
.metric-item .label {
  display: block;
  font-size: 0.75rem;
  color: #94a3b8;
}
.metric-item .value {
  font-family: monospace;
  font-size: 1.1rem;
  font-weight: bold;
  color: #38bdf8;
}
</style>