<template>
  <div class="grid" id="loginPage">
    <vs-row>
      <vs-col type="flex" justify="center" align="center" lg="12" sm="12" xs="12" class="section align-center background" style="flex-direction: column">
        <div class="login-form p-5">
          <img src="~/assets/images/logo-pt-badak.png" class="navbar-logo" alt="Onega Sign" style="width: 150px;height: auto;margin-bottom: 20px" />

<!--          <h2 style="text-align: center; margin-bottom: 5px;">Onega Sign</h2>-->
          <p style="text-align: center;">Use your account details to login to the apps.</p>
          <validation-observer ref="form" v-slot="{ handleSubmit }">
            <form @submit.prevent.stop="handleSubmit(submitLogin)" autocomplete="off">
              <div style="margin-top: 50px">
                <validation-provider name="Email" :rules="{ required: true, email: true }" vid="email" v-slot="validationContext">
                  <vs-input placeholder="Email" v-model="input.email" style="margin-bottom: 20px">
                    <template #message-warn>
                      {{ validationContext.errors[0] }}
                    </template>
                  </vs-input>
                </validation-provider>

                <validation-provider name="Password" :rules="{ required: true }" vid="password" v-slot="validationContext">
                  <vs-input :type="showPasswordInput" placeholder="Password" v-model="input.password" :visiblePassword="hasVisiblePassword" icon-after @click-icon="hasVisiblePassword = !hasVisiblePassword" style="margin-bottom: 15px">
                    <template #message-warn>
                      {{ validationContext.errors[0] }}
                    </template>
                    <template #icon>
                      <img v-if="!hasVisiblePassword" src="~/assets/icons/visibility.svg" style="height: 2em; width: 2em" alt="" />
                      <img v-else src="~/assets/icons/unvisibility.svg" style="height: 2em; width: 2em" alt="" />
                    </template>
                  </vs-input>
                </validation-provider>
                <vs-row>
                  <vs-col type="flex" justify="center" align="center" lg="12" sm="12" xs="12" class="align-center">
                    <vs-button size="small" type="submit" color="#079FB7" style="width: 100%" class="m-0">
                      <p style="color: #ffffff; font-weight: bold;">
                        LOGIN
                      </p>
                    </vs-button>
                  </vs-col>
                  <vs-col type="flex" justify="center" align="center" lg="12" sm="12" xs="12" class="align-center">
                    <p style="margin-top: 25px; cursor: pointer; color: #afafaf" @click="forgotPasswordRoute">
                      Lupa Password?
                    </p>
                  </vs-col>
                </vs-row>
              </div>
            </form>
          </validation-observer>
        </div>
        <div class="version-row" style="">
          <p>
            Untuk penggunaan yang lebih optimal, gunakan aplikasi mobile yang dapat diunduh dari
            <a href="#" target="_black" style="color: #f1b04a">Google Play</a>
            dan
            <a href="#" target="_black" style="color: #f1b04a">App Store</a>
            .
          </p>
          <span>Versi {{ version }} </span>
          <span> | </span>
          <span> Build {{ buildNumber }}</span>
        </div>
      </vs-col>
    </vs-row>
  </div>
</template>

<script>
export default {
  layout: "guest",
  components: {},
  computed: {
    version() {
      return process.env.version;
    },
    buildNumber() {
      return process.env.buildNumber;
    },
  },
  fetch() {},
  data() {
    return {
      input: {
        email: "",
        password: "",
      },
      messages: {
        email: ["Pleace check your Email address"],
        password: ["Please check your Password"],
      },

      showPasswordInput: "password",
      showIcon: "",
      hasVisiblePassword: false,
    };
  },
  methods: {
    forgotPasswordRoute(e) {
      this.$router.replace("/forgot_password");
    },
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null;
    },
    async submitLogin() {
      this.$store
        .dispatch("authorization/login", this.input)
        .then(() => {
          window.location.reload();
        })
        .catch((error) => {
          console.error(error);
          this.$toast.error("Username atau Password salah!", {
            duration: 5000,
          });
        });
    },
  },
  watch: {},
};
</script>

<style scoped>
.flex {
  display: flex;
  align-items: center;
  gap: 10px;
}

.section {
  height: 100vh;
  background: #ffffff;
  color: #1a1d20;
}

.login-form {
  background: #ffffff;
  /* width: 30%; */
  border: 1px solid rgba(25,24,35,.1490196078);
  border-radius: 10px;
}

.background {
  height: 100vh;
  width: 100%;
  background-color: #f7f6f7;
  /* background-image: url("../assets/images/bg-onega.jpg"); */
  background-position: center;
  /* Center the image */
  background-repeat: no-repeat;
  /* Do not repeat the image */
  background-size: cover;
}

.vs-input-parent>>>.vs-input__message {
  text-align: justify;
  margin-top: 5px;
}

.visibility-icons {
  margin-top: 0.5em;
}

.eye-icon-wrapper {
  width: 2em;
  background-color: white;
  height: 50px;
}

.password-input {
  border-top-right-radius: 0px !important;
  border-bottom-right-radius: 0px !important;
}

.version-row {
  align-items: center;
  flex-direction: column;
  /* font-size: 14px; */
  font-size: 0.75rem;
  line-height: 1.6;
  position: absolute;
  bottom: 25px;
}
</style>
