<!-- components/VisualizerCanvas.vue -->
<script setup>
import { ref, onMounted, watch } from 'vue';

const props = defineProps({
  array: { type: Array, default: () => [] },
  comparing: { type: Array, default: () => [] },
  swapping: { type: Array, default: () => [] },
  sorted: { type: Array, default: () => [] },
  pivot: { type: Number, default: null } // Prop do pivô unificada aqui!
});

const canvasRef = ref(null);

const draw = () => {
  const canvas = canvasRef.value;
  if (!canvas || !props.array.length) return;
  const ctx = canvas.getContext('2d');
  
  const width = canvas.width;
  const height = canvas.height;
  const barWidth = width / props.array.length;
  const maxValue = Math.max(...props.array, 1);

  ctx.clearRect(0, 0, width, height);

  props.array.forEach((val, index) => {
    const barHeight = (val / maxValue) * (height - 20);
    const x = index * barWidth;
    const y = height - barHeight;

    // Definição de Cores com o Pivô incluído
    if (index === props.pivot) {
      ctx.fillStyle = '#a855f7'; // Roxo: Pivô
    } else if (props.sorted.includes(index)) {
      ctx.fillStyle = '#22c55e'; // Verde: Ordenado
    } else if (props.swapping.includes(index)) {
      ctx.fillStyle = '#ef4444'; // Vermelho: Troca
    } else if (props.comparing.includes(index)) {
      ctx.fillStyle = '#eab308'; // Amarelo: Comparação
    } else {
      ctx.fillStyle = '#3b82f6'; // Azul: Padrão
    }

    ctx.fillRect(x, y, barWidth - 1, barHeight);
  });
};

watch(
  () => [props.array, props.comparing, props.swapping, props.sorted, props.pivot], 
  draw, 
  { deep: true }
);

onMounted(draw);
</script>

<template>
  <div class="canvas-container">
    <canvas ref="canvasRef" width="800" height="400"></canvas>
  </div>
</template>

<style scoped>
.canvas-container {
  display: flex;
  justify-content: center;
  background-color: #0f172a;
  padding: 1rem;
  border-radius: 8px;
}
canvas {
  width: 100%;
  max-width: 800px;
}
</style>