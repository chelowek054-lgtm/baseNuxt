<template>
  <div class="model-viewer">
    <div ref="container" class="model-container"/>
    <div v-if="loading" class="loading-overlay">Loading model...</div>
    <div v-if="error" class="error-message">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import {ref, watch} from 'vue';
import useFittingRoom from "@/composables/useFittingRoom";
import {ClothOptions} from "../core/models/clothes/ClothesManager";

const props = defineProps<{
  modelBlob?: Blob,
  clothesBlob?: Blob,
}>();

const container = ref<HTMLElement | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);
const {loadModelFromBlob, loadClothModel} = useFittingRoom(container);

const loadModel = async (blobModel: Blob) => {
  loading.value = true;
  error.value = null;
  try {
    const success = await loadModelFromBlob(blobModel);
    if (!success) {
      error.value = 'Failed to load model';
    }
  } catch (err) {
    console.error(err);
    error.value = 'Error loading model';
  } finally {
    loading.value = false;
  }
};

const loadModelClothes = async (blobClothes: Blob) => {
  loading.value = true;
  error.value = null;
  try {
    const options: ClothOptions = {

    }
    const success = await loadClothModel(blobClothes, options);
    if (!success) {
      error.value = 'Failed to load model';
    }
  } catch (err) {
    console.error(err);
    error.value = 'Error loading model';
  } finally {
    loading.value = false;
  }
};

watch(() => props.modelBlob, (newModelBlob) => {
  if (newModelBlob) {
    loadModel(newModelBlob);
  }
});

watch(() => props.clothesBlob, (newClothesBlob) => {
  if (newClothesBlob) {
    loadModelClothes(newClothesBlob);
  }
});

</script>

<style scoped>
.model-viewer {
  position: relative;
  width: 100%;
  height: 500px;
  min-width: 400px;
}

.model-container {
  width: 100%;
  height: 100%;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.7);
}

.error-message {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 20px;
  background-color: #ffebee;
  color: #f44336;
  border-radius: 4px;
}
</style>