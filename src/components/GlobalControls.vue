<!-- src/components/GlobalControls.vue -->
<script setup>
defineProps({
  isGlobalRunning: { type: Boolean, default: false },
  arraySize: { type: Number, default: 60 },
  speed: { type: Number, default: 80 }
});

const emit = defineEmits([
  'toggle-play', 
  'generate-array', 
  'update:arraySize', 
  'update:speed'
]);
</script>

<template>
  <div class="global-controls">
    <!-- Botão de Iniciar / Pausar -->
    <button class="btn primary" @click="emit('toggle-play')">
      {{ isGlobalRunning ? '⏸️ Pausar Ambos' : '▶️ Iniciar Duelo' }}
    </button>

    <!-- Botão de Novo Array -->
    <button 
      class="btn secondary" 
      @click="emit('generate-array')" 
      :disabled="isGlobalRunning"
    >
      🔄 Gerar Novo Array
    </button>

    <!-- Slider de Tamanho do Array -->
    <div class="control-group">
      <label>Tamanho: {{ arraySize }}</label>
      <input 
        type="range" 
        min="10" 
        max="150" 
        :value="arraySize" 
        @input="emit('update:arraySize', Number($event.target.value))"
        @change="emit('generate-array')"
        :disabled="isGlobalRunning" 
      />
    </div>

    <!-- Slider de Velocidade -->
    <div class="control-group">
      <label>Velocidade</label>
      <input 
        type="range" 
        min="1" 
        max="100" 
        :value="speed" 
        @input="emit('update:speed', Number($event.target.value))"
      />
    </div>
  </div>
</template>

<style scoped>
.global-controls {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  justify-content: center;
  background-color: #1e293b;
  padding: 1rem 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}
.btn {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: opacity 0.2s;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn.primary { 
  background-color: #3b82f6; 
  color: white; 
}
.btn.secondary { 
  background-color: #475569; 
  color: white; 
}
.control-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.85rem;
}
</style>