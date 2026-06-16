<script setup>
import { ref, onBeforeMount, computed } from 'vue';
import AppBar from './partials/AppBar.vue';
import { useFetch } from '@hooks/useFetch';

let images = ref(null);
let imagesError = ref(true);
let isLoading = ref(true);
let filterStrength = ref(0);
let filterOption = ref('');

const isFilterActive = computed(() => {
  return typeof filterOption.value === 'string' && filterOption.value !== '';
});

onBeforeMount(async () => {
  try {
    // const res = await fetch('http://localhost:3005/api/v1/images');
    // images.value = await res.json();

    const {
      data,
      isLoading: loading,
      hasError,
    } = await useFetch('http://localhost:3005/api/v1/images');
    images.value = data.value;
    isLoading.value = loading.value;
    imagesError.value = hasError.value;
  } catch (error) {
    throw error;
  }
});
</script>

<template>
  <v-responsive>
    <v-app>
      <v-container>

        <AppBar />
        <v-main>
          <v-progress-circular v-if="isLoading && !imagesError" indeterminate size="51" width="5"></v-progress-circular>

          <template v-if="!imagesError && !isLoading">
            <v-row>
              <v-col cols="12" md="6" lg="5">
                <v-select v-model="filterOption" clearable label="Filter" :items="['grayscale', 'sepia']">
                </v-select>
              </v-col>

              <v-col cols="12" md="6" lg="5">
                <v-slider v-model="filterStrength" min="0" max="100" step="20" thumb-label :disabled="!isFilterActive">
                  <template v-slot:append>
                    <span>stark</span>
                  </template>
                  <template v-slot:prepend>
                    <span>schwach</span>
                  </template>
                  <template v-slot:details>
                    <span>Stelle die Stärke des Filters ein.</span>
                  </template>
                </v-slider>
              </v-col>

              <v-spacer class="my-4"></v-spacer>
            </v-row>

            <v-row>
              <v-col align-self="center" v-for="(src, index) in images" :key="index" cols="12" sm="6" md="3">
                <v-img :class="isFilterActive ? 'filter--' + filterOption : ''" width="300" aspect-ratio="16/9"
                  placeholder cover :src="src" lazy-src="https://placehold.co/600x400">
                  <template v-slot:placeholder>
                    <v-row class="d-flex align-center justify-center fill-height">
                      <v-progress-circular color="grey-lighten-4" indeterminate></v-progress-circular>
                    </v-row>
                  </template>
                </v-img>
              </v-col>
            </v-row>
          </template>
        </v-main>
      </v-container>
    </v-app>
  </v-responsive>
</template>

<style lang="scss" scoped>
.filter--grayscale {
  filter: grayscale(calc(v-bind('filterStrength') * 1%));
}

.filter--sepia {
  filter: sepia(calc(v-bind('filterStrength') * 1%));
}
</style>
