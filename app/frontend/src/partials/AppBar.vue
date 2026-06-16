<script setup>
import { computed, ref } from 'vue';
import { useTheme } from 'vuetify';
import UploadForm from '@components/UploadForm.vue';

const dialog = ref(false);
const theme = useTheme();

const themeToggleIcon = computed(() => {
  return theme.global.current.value.dark
    ? 'mdi:mdi-brightness-5'
    : 'mdi:mdi-brightness-4';
});

</script>

<template>
  <v-app-bar name="app" color="primary" scroll-behaviour="elevate" :elevation="5" prominent>
    <v-app-bar-title class="text-left text-md-center">Vue Gallery</v-app-bar-title>
    <template v-slot:append>
      <v-dialog v-model="dialog" width="auto">
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props" icon="mdi:mdi-upload"></v-btn>
        </template>

        <v-card class="pa-2">
          <v-card-title class="text-h5"> Bilder hochladen </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <UploadForm />
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="blue-darken-1" variant="text" @click="dialog = false">schließen</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <v-tooltip text="Theme Schalter" location="bottom">
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props" :icon="themeToggleIcon" @click="$vuetify.theme.cycle()"></v-btn>
        </template>
      </v-tooltip>
    </template>
  </v-app-bar>
</template>
