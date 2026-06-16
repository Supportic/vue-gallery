import { reactive, toRefs } from 'vue';

export const useFetch = async (url, options) => {
  options = options ?? {
    json: true,
    skip: false
  };

  const state = reactive({
    isLoading: true,
    hasError: false,
    errorMessage: '',
    response: null,
    data: null
  })

  const fetchData = async () => {
    state.isLoading = true;
    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(response.statusText());
      }

      state.response = response;

      if (options.json) {
        state.data = await response.json();
        return;
      }

      state.data = response.data;
    } catch (err) {
      state.hasError = true;
      state.errorMessage = err.message;
    } finally {
      state.isLoading = false;
    }
  }

  !options.skip && await fetchData();

  // ref(isLoading), ref(hasError), ref(errorMessage), ref(data)
  return {
    ...toRefs(state),
    fetchData
  }
}