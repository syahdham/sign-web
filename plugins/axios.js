export default function ({app, $axios, redirect}, inject) {
  if (app.$auth) {
    if (!app.$auth.$state.user) {
      app.store.commit("authorization/Logout")
    }
  }
}
