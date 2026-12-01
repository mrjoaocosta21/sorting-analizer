<!-- src/App.vue -->
<script setup>
import { ref } from 'vue';
import GlobalControls from './components/GlobalControls.vue';
import SortInstance from './components/SortInstance.vue';

const arraySize = ref(60);
const initialArray = ref([]);
const isGlobalRunning = ref(false);
const speed = ref(80);

// Gera um array aleatório e atribui a ambos
const generateNewArray = () => {
  isGlobalRunning.value = false;
  initialArray.value = Array.from(
    { length: arraySize.value }, 
    () => Math.floor(Math.random() * 280) + 20
  );
};

const togglePlay = () => {
  isGlobalRunning.value = !isGlobalRunning.value;
};

// Gera o primeiro array ao carregar
generateNewArray();
</script>

<template>
  <main class="container">
    <header>
      <h1>Duelo de Algoritmos de Ordenação</h1>
      <p>Mesmo array inicial testado sob condições idênticas</p>
    </header>

    <!-- Barra de Controles encapsulada no novo componente -->
    <GlobalControls 
      v-model:arraySize="arraySize"
      v-model:speed="speed"
      :isGlobalRunning="isGlobalRunning"
      @toggle-play="togglePlay"
      @generate-array="generateNewArray"
    />

    <!-- Grid do Duelo (Lado a Lado) -->
    <div class="duelo-grid">
      <SortInstance 
        :initialArray="initialArray"
        :isGlobalRunning="isGlobalRunning"
        :speed="speed"
      />
      <SortInstance 
        :initialArray="initialArray"
        :isGlobalRunning="isGlobalRunning"
        :speed="speed"
      />
    </div>
  </main>
</template>

<style scoped>
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  font-family: system-ui, -apple-system, sans-serif;
  color: white;
}
header {
  text-align: center;
  margin-bottom: 2rem;
}
header h1 {
  margin: 0;
  font-size: 2.2rem;
}
header p {
  color: #94a3b8;
  margin-top: 0.5rem;
}

/* Layout Responsivo para o Duelo Lado a Lado */
.duelo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 1.5rem;
}
</style>