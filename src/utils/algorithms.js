// Retorna objetos descrevendo o estado atual a cada etapa:
// { array, comparing: [i, j], swapping: [i, j], sorted: [indices...] }

export function* bubbleSortGenerator(array) {
  const arr = [...array];
  const n = arr.length;
  const sorted = [];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Notifica comparação
      yield { arr: [...arr], comparing: [j, j + 1], sorted: [...sorted] };

      if (arr[j] > arr[j + 1]) {
        // Troca os elementos
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        // Notifica troca
        yield { arr: [...arr], swapping: [j, j + 1], sorted: [...sorted] };
      }
    }
    sorted.push(n - 1 - i);
  }
  sorted.push(0);
  yield { arr: [...arr], sorted: [...Array(n).keys()] }; // Finalizado
}

// utils/algorithms.js

export function* quickSortGenerator(array) {
  const arr = [...array];
  // Delega o processo para a função recursiva auxiliar
  yield* quickSortHelper(arr, 0, arr.length - 1);
  
  // No final, sinaliza que todo o array está ordenado (verde)
  yield { 
    arr: [...arr], 
    comparing: [], 
    swapping: [], 
    pivot: null, 
    sorted: [...Array(arr.length).keys()] 
  };
}

function* quickSortHelper(arr, low, high) {
  if (low < high) {
    // Acha o índice do pivô e executa as animações de partição
    const pivotIndex = yield* partition(arr, low, high);

    // Ordena recursivamente a metade esquerda e depois a direita
    yield* quickSortHelper(arr, low, pivotIndex - 1);
    yield* quickSortHelper(arr, pivotIndex + 1, high);
  }
}

function* partition(arr, low, high) {
  const pivotValue = arr[high]; // Escolhe o último elemento como pivô
  let i = low - 1;

  for (let j = low; j < high; j++) {
    // Notifica que estamos comparando o elemento atual arr[j] com o Pivô
    yield {
      arr: [...arr],
      comparing: [j],
      swapping: [],
      pivot: high,
      sorted: []
    };

    if (arr[j] < pivotValue) {
      i++;
      // Troca elementos menores que o pivô para a esquerda
      [arr[i], arr[j]] = [arr[j], arr[i]];

      // Notifica a troca de posições
      yield {
        arr: [...arr],
        comparing: [],
        swapping: [i, j],
        pivot: high,
        sorted: []
      };
    }
  }

  // Coloca o pivô na sua posição definitiva final
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  
  yield {
    arr: [...arr],
    comparing: [],
    swapping: [i + 1, high],
    pivot: i + 1,
    sorted: []
  };

  return i + 1; // Retorna o índice do pivô
}

// utils/algorithms.js

export function* mergeSortGenerator(array) {
  const arr = [...array];
  const n = arr.length;

  // Delega o processo para a função recursiva auxiliar
  yield* mergeSortHelper(arr, 0, n - 1);

  // No final, sinaliza que todo o array está ordenado (verde)
  yield {
    arr: [...arr],
    comparing: [],
    swapping: [],
    pivot: null,
    sorted: [...Array(n).keys()]
  };
}

function* mergeSortHelper(arr, left, right) {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  yield* mergeSortHelper(arr, left, mid);
  yield* mergeSortHelper(arr, mid + 1, right);
  yield* merge(arr, left, mid, right);
}

function* merge(arr, left, mid, right) {
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);

  let i = 0;
  let j = 0;
  let k = left;

  while (i < leftArr.length && j < rightArr.length) {
    // Notifica que estamos comparando os dois elementos das metades
    yield {
      arr: [...arr],
      comparing: [left + i, mid + 1 + j],
      swapping: [],
      pivot: null,
      sorted: []
    };

    if (leftArr[i] <= rightArr[j]) {
      arr[k] = leftArr[i];
      i++;
    } else {
      arr[k] = rightArr[j];
      j++;
    }

    // Notifica a escrita do valor de volta no array
    yield {
      arr: [...arr],
      comparing: [],
      swapping: [k],
      pivot: null,
      sorted: []
    };
    k++;
  }

  while (i < leftArr.length) {
    arr[k] = leftArr[i];
    yield {
      arr: [...arr],
      comparing: [],
      swapping: [k],
      pivot: null,
      sorted: []
    };
    i++;
    k++;
  }

  while (j < rightArr.length) {
    arr[k] = rightArr[j];
    yield {
      arr: [...arr],
      comparing: [],
      swapping: [k],
      pivot: null,
      sorted: []
    };
    j++;
    k++;
  }
}