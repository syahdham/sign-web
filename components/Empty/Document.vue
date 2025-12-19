<template>
  <div @click="execute" class="vs-col--w-3 empty-document" :style="contentStyle">
    <img src="~/assets/icons/empty_document.svg">
    <h3 class="text-center">{{ text }}</h3>
  </div>
</template>

<script>
export default {
  props: {
    title: {type: String},
    action: {type: Function}
  },
  computed: {
    contentStyle() {
      return this.action ? 'cursor: pointer' : ''
    },
    text() {
      return this.title
    }
  },
  name: 'empty-document',
  methods: {
    execute() {
      if (this.action) {
        this.action()
      }
    }
  }
}
</script>

<style scoped>
  .empty-document {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-flow: column;
  }

  .empty-document img {
    max-height: 15em;
    max-width: 15em;
  }

  .empty-document h3 {
    text-transform: uppercase;
    text-shadow: 2px 2px 8px #cccccc;
    color: rgba(17,18,20, 0.5);
  }
</style>
