<script setup>
import { ref } from 'vue';
import { useFetch } from '@hooks/useFetch';

const form = ref(null);
const inputUpload = ref(null);

const files = ref([]);
const isFormValid = ref(false);

const fileRules = [
  (value) => {
    return (
      !value ||
      !value.length ||
      value.every((file) => file.size < 2_000_000) ||
      'Die Größe einer Bilddatei darf nicht mehr als 2MB groß sein!'
    );
  },
];

const validate = async () => {
  const { valid } = await form.value.validate();

  isFormValid.value = valid;
};

const uploadImages = async (evt) => {
  const formData = new FormData();

  for (const image of files.value) {
    formData.append('files', image);
  }

  let { data } = await useFetch('http://localhost:3005/api/v1/images/upload', {
    method: 'POST',
    body: formData,
  });
};
</script>

<template>
  <v-sheet width="600" class="mx-auto">
    <v-form ref="form" @submit="uploadImages">
      <v-file-input
        ref="inputUpload"
        v-model="files"
        :rules="fileRules"
        show-size
        single-line
        accept="image/jpeg, image/png, image/webp, image/svg"
        multiple
        prepend-icon="mdi:mdi-image"
        label="Bilder hochladen"
        variant="outlined"
        clearable
        @change="validate"
        @blur="validate"
      >
      </v-file-input>
      <v-spacer class="mb-4"></v-spacer>
      <v-btn
        type="submit"
        block
        @click="validate"
        :disabled="files.length === 0 || !isFormValid"
        >Upload</v-btn
      >
    </v-form>
  </v-sheet>
</template>
