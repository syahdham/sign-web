export default {
  data() {
    return {
      page: 1,
      lastPage: 0
    }
  },
  created() {
    window.addEventListener('scroll', this.handleScroll)
  },
  destroyed() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    async infiniteHandler(state, options) {
      this.$nextTick(async () => {
        const { endpoint, params, store } = options
        try {
          const { data } = await this.$axios.get(endpoint, {
            params: {...params, page: this.page}
          })

          if (data.data.length > 0) {
            this.lastPage = data.pagination.total_pages;

            this.$store.commit(store, {data: data.data, page: this.page});

            if (this.page === this.lastPage) {
              this.page = 1;
              state.complete();
            } else {
              this.page += 1;
            }

            state.loaded();
          } else {
            this.page = 1;
            state.complete();
          }

        } catch (e) {
          console.warn(e)
          state.complete();
        }
      })
    },
    handleScroll() {
      let elHeader = document.querySelector('.doc-header')
      let elContent = document.querySelector('.doc-content')

      if (30 < window.scrollY) {
        elHeader.classList.add('fixed')
        // elContent.setAttribute('style', `margin-top: ${elHeader.clientHeight}px`)
      } else {
        elHeader.classList.remove('fixed')
        elContent.removeAttribute('style')
      }
    }
  }
}
