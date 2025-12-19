<template>
  <div class="grid">
    <vs-row>
      <vs-col
        type="flex"
        justify="center"
        align="center"
        lg="6"
        sm="12"
        xs="12"
        class="section align-center"
      >
        <div style="padding: 30px;">
          <h2 style="text-align: left;">
            Lupa Password
          </h2>
          <p style="text-align: left;">
            Masukan email yang terdaftar di sistem kami.
          </p>
          <validation-observer
            v-if="!isOtpSubmitted"
            ref="form"
            v-slot="{ handleSubmit }"
          >
            <form
              @submit.prevent.stop="handleSubmit(submitOtp)"
              autocomplete="off"
            >
              <div style="margin-top: 50px;">
                <validation-provider
                  name="kolom email"
                  :rules="{ required: true, email: true }"
                  vid="email"
                  v-slot="validationContext"
                >
                  <vs-input
                    label="Email"
                    v-model="input.email"
                    style="margin-bottom: 10px;"
                  >
                    <template #message-danger>
                      {{ validationContext.errors[0] }}
                    </template>
                  </vs-input>
                </validation-provider>

                <br />
                <vs-row>
                  <vs-col lg="12" sm="6" xs="12" class="align-center">
                    <vs-button size="large" type="submit" block color="#AFAFAF">
                      <p
                        class="medium"
                        style="color:#C1272D; font-weight: bold; font-size: 15px;"
                      >
                        Kirim
                      </p>
                    </vs-button>
                  </vs-col>
                </vs-row>
              </div>
            </form>
          </validation-observer>

          <validation-observer
            v-if="isOtpSubmitted"
            ref="form"
            v-slot="{ handleSubmit }"
          >
            <form
              @submit.prevent.stop="handleSubmit(forgotPasswordValidation)"
              autocomplete="off"
            >
              <div style="margin-top: 50px;">
                <validation-provider
                  name="kolom otp"
                  :rules="{ required: true }"
                  vid="otp"
                  v-slot="validationContext"
                >
                  <vs-input
                    type="number"
                    label="OTP"
                    v-model="validationPassword.otp"
                    style="margin-bottom: 25px;"
                  >
                    <template #message-danger>
                      {{ validationContext.errors[0] }}
                    </template>
                  </vs-input>
                </validation-provider>

                <validation-provider
                  name="kolom password"
                  :rules="{ required: true }"
                  vid="passwordTarget"
                  v-slot="validationContext"
                >
                  <vs-input
                    label="Password Baru"
                    type="password"
                    v-model="validationPassword.password"
                    style="margin-bottom: 25px;"
                  >
                    <template #message-danger>
                      {{ validationContext.errors[0] }}
                    </template>
                  </vs-input>
                </validation-provider>

                <validation-provider
                  name="kolom konfirmasi password"
                  :rules="{ required: true, confirmed: 'passwordTarget' }"
                  vid="passwordConfirm"
                  v-slot="validationContext"
                >
                  <vs-input
                    type="password"
                    label="Ulangi Password"
                    v-model="validationPassword.confirmPassword"
                    style="margin-bottom: 25px;"
                  >
                    <template #message-danger>
                      {{ validationContext.errors[0] }}
                    </template>
                  </vs-input>
                </validation-provider>

                <br />
                <vs-row>
                  <vs-col lg="12" sm="6" xs="12" class="align-center">
                    <vs-button size="large" type="submit" block color="#C1272D">
                      <p class="medium">
                        Kirim
                      </p>
                    </vs-button>
                  </vs-col>
                </vs-row>
              </div>
            </form>
          </validation-observer>

          <br />
          <vs-row>
            <vs-col lg="12" sm="6" xs="12" class="align-center">
              <span class="text-back"
                >Kembali ke halaman
                <router-link to="/" style="color:#f1b04a"
                  >login</router-link
                ></span
              >
            </vs-col>
          </vs-row>
        </div>
      </vs-col>
      <vs-col
        type="flex"
        justify="center"
        align="center"
        lg="6"
        sm="12"
        xs="12"
        class="section xs-none sm-none"
      >
        <div class="background flex align-center justify-center">
          <img src="~/assets/images/new-logo-tp.png" width="200" />
        </div>
      </vs-col>
    </vs-row>
  </div>
</template>

<script>
import Logo from "~/components/Logo.vue";
import VuesaxLogo from "~/components/VuesaxLogo.vue";

export default {
  auth: false,
  layout: "guest",
  components: {
    Logo,
    VuesaxLogo
  },
  data() {
    return {
      input: {
        email: ""
      },
      validationPassword: {
        otp: "",
        password: "",
        confirmPassword: ""
      },
      messages: {
        email: ["Mohon periksa kembali Email Anda"],
        password: ["Mohon periksa kembali Password Anda"]
      },
      isOtpSubmitted: false
    };
  },
  methods: {
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null;
    },
    submitOtp() {
      const loading = this.$vs.loading({ text: "Loading..." });
      this.$store
        .dispatch("authorization/submitOtp", this.input)
        .then(() => {
          this.$toast.success("OTP telah dikirim ke email Anda!", {
            duration: 5000
          });
          loading.close();
          this.isOtpSubmitted = true;
        })
        .catch(error => {
          loading.close();
          const errorMessage = error.response.data.message;
          this.$toast.error(errorMessage, {
            duration: 5000
          });
        });
    },
    forgotPasswordValidation() {
      const loading = this.$vs.loading({ text: "Loading..." });
      const payload = {
        email: this.input.email,
        otp_number: this.validationPassword.otp,
        password: this.validationPassword.password
      };
      this.$store
        .dispatch("authorization/forgotPasswordValidation", payload)
        .then(() => {
          this.$toast.success(
            "Password telah diubah!\nSilahkan login untuk melanjutkan!",
            {
              duration: 5000
            }
          );
          loading.close();
          this.isOtpSubmitted = true;
          this.$router.replace("/login");
        })
        .catch(error => {
          const errorMessage = error.response.data.message;
          this.$toast.error("Kode OTP Tidak Sesuai!", {
            duration: 5000
          });
          loading.close();
        });
    }
  }
};
</script>

<style scoped>
.section {
  height: 100vh;
  /* background: #5384e3; */
  background: #c1272d;
  color: #ffffff;
}

.background {
  height: 100vh;
  width: 100%;
  background-color: #afafaf;
  /* background-image: url("../assets/images/background.png"); */
  background-position: center; /* Center the image */
  background-repeat: no-repeat; /* Do not repeat the image */
  background-size: cover;
}

.vs-input-parent >>> .vs-input__message {
  text-align: justify;
  margin-top: 5px;
}

.text-back {
  font-size: 13px;
}
</style>
