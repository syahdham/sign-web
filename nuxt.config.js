let appEnv = process.env.NODE_ENV || "development";
import { MasterKeys } from "./config.js";

export default {
  // Disable server-side rendering (https://go.nuxtjs.dev/ssr-mode)
  ssr: false,
  env: {
    baseUrl: MasterKeys[appEnv].baseUrl,
    version: "1.0.0",
    buildNumber: "28052025100"
  },
  // Global page headers (https://go.nuxtjs.dev/config-head)
  head: {
    title: "Onega Sign",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "description",
        name: "description",
        content: "OnegaSign: Simplifying Secure Signatures with Your Trusted Digital Signing Solution."
      },
      { name: "msapplication-TileColor", content: "#ffffff" },
      { name: "msapplication-TileImage", content: "/onega-logo-white.jpg" },
      { name: "theme-color", content: "#ffffff" },
      {
        hid: "og:title",
        property: "og:title",
        content: "Onega Sign | Your Trusted Digital Signing Solution."
      },
      {
        hid: "og:description",
        property: "og:description",
        content: "OnegaSign: Simplifying Secure Signatures with Your Trusted Digital Signing Solution."
      },
      {
        hid: "og:image",
        property: "og:image",
        itemprop: "image",
        content: MasterKeys[appEnv].hostUrl + "onega-logo-white.jpg"
      },
      { hid: "og:image:width", property: "og:image:width", content: "300" },
      { hid: "og:image:height", property: "og:image:height", content: "300" }
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      {
        rel: "apple-touch-icon",
        size: "57x57",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "60x60",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "72x72",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "76x76",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "114x114",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "120x120",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "144x144",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "152x152",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "apple-touch-icon",
        size: "180x180",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "icon",
        type: "image/jpeg",
        sizes: "192x192",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "icon",
        type: "image/jpeg",
        sizes: "32x32",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "icon",
        type: "image/jpeg",
        sizes: "96x96",
        href: "/onega-logo-white.jpg"
      },
      {
        rel: "icon",
        type: "image/jpeg",
        sizes: "16x16",
        href: "/onega-logo-white.jpg"
      },
      { rel: "manifest", href: "/manifest.json" },
      {
        rel: "stylesheet",
        type: "text/css",
        href:
          "https://fonts.googleapis.com/css2?family=Lato:wght@300;400;900&display=swap"
      },
      {
        rel: "stylesheet",
        type: "text/css",
        href:
          "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
      },
      {
        rel: "stylesheet",
        type: "text/css",
        href: "https://fonts.googleapis.com/icon?family=Material+Icons"
      },
      {
        rel: "stylesheet",
        type: "text/css",
        href:
          "https://cdnjs.cloudflare.com/ajax/libs/animate.css/3.5.2/animate.min.css"
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com'
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: true
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap'
      },
    ]
  },

  // Global CSS (https://go.nuxtjs.dev/config-css)
  css: [
    "~/assets/css/style.css",
    "~/assets/css/vuesax.css",
    "~/assets/css/gfont.css",
    "~/assets/css/onega-style.css",
  ],

  // Plugins to run before rendering page (https://go.nuxtjs.dev/config-plugins)
  plugins: [
    "@/plugins/directives",
    "@/plugins/eventBus",
    "@/plugins/moment",
    "@/plugins/signaturePad",
    "@/plugins/validation",
    "@/plugins/vuesax",
    "@/plugins/dragable",
    "@/plugins/vue-js-modal",
    "@/plugins/vue-clipboard2",
    "@/plugins/vuedraggable",
    "@/plugins/vue-toast-notification",
    "@/plugins/vue-bottom-sheet",
    { src: "~/plugins/vue2-editor.js", ssr: false }
  ],

  // Auto import components (https://go.nuxtjs.dev/config-components)
  components: {
    dirs: [
      "~/components",
      {
        path: "~/components/Empty",
        prefix: "Empty"
      },
      {
        path: "~/components/Panels",
        prefix: "Panel"
      },
      {
        path: "~/components/Sections",
        prefix: "Section"
      },
      {
        path: "~/components/Modals",
        prefix: "Modals"
      }
    ]
  },

  // Modules for dev and build (recommended) (https://go.nuxtjs.dev/config-modules)
  buildModules: [],

  // Modules (https://go.nuxtjs.dev/config-modules)
  modules: [
    "@nuxtjs/axios",
    "@nuxtjs/pwa",
    "@nuxtjs/auth",
  ],

  // recaptcha: {
  //   /* reCAPTCHA options */
  //   siteKey: process.env.VUE_APP_SITEKEY, // Site key for requests
  //   version: 2, // Version
  //   size: "compact" // Size: 'compact', 'normal', 'invisible' (v2)
  // },

  // Axios module configuration (https://go.nuxtjs.dev/config-axios)
  axios: {
    baseURL: MasterKeys[appEnv].baseUrl,
    headers: {
      BuildNumber: 620,
      common: {
        Version: process.env.WEB_VERSION
      }
    }
  },

  auth: {
    cookie: false,
    strategies: {
      local: {
        endpoints: {
          login: {
            url: "/login",
            method: "post",
            propertyName: "data.token"
          },
          logout: {
            url: "/logout",
            method: "post"
          },
          user: {
            url: "/profile",
            method: "get",
            propertyName: "user_detail"
          }
        }
        // autoFetchUser: false
      }
    },
    redirect: {
      login: "/login",
      logout: "/",
      callback: "/login",
      home: "/"
    },
    plugins: ["~/plugins/axios.js"]
  },

  router: {
    middleware: ["auth"]
  },

  // Build Configuration (https://go.nuxtjs.dev/config-build)
  build: {},
};
