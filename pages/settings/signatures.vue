<template>
    <div class="setting py-5">
        <Sidebar />
        <div class="settings-container">
            <h2>Signatures & Stamps</h2>

            <div class="row">
                <div class="col-6">
                    <div class="card mt-5">
                        <div class="card-header">
                            <h4 style="margin: 0;">Signatures</h4>
                            <div style="display: flex; gap: 8px;">
                                <button v-if="signatureImage != null" class="btn-danger btn-sm" @click="removeSignature">Remove Signature</button>
                                <button class="btn-primary btn-sm" @click="showSignaturePad = !showSignaturePad">{{ signatureImage ? 'Update' : 'Add' }} Signature</button>
                            </div>
                        </div>
                        <div class="card-body" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 220px;">
                            <img v-if="signatureImage" :src="signatureImage" alt="Signature" style="max-width: 100%; max-height: 200px;" />
                            <p v-else style="text-align: center;">No signature saved yet.</p>
                        </div>
                    </div>
                </div>
                <div class="col-6">
                    <div class="card mt-5">
                        <div class="card-header">
                            <h4 style="margin: 0;">Stamps</h4>
                            <div>
                                <button class="btn-primary btn-sm" @click="requestStamp">Request Stamps</button>
                            </div>
                        </div>
                        <div class="card-body" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 220px;">
                            <vs-row v-if="stampImages">
                                <vs-col w="6" v-for="data in stampImages" :key="data.key">
                                    <img height="75px" :src="data.stamp" ref="stamps" alt="Stamp-Signature" />
                                </vs-col>
                            </vs-row>
                            <p v-else style="text-align: center;">No stamp saved yet.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

<!--        <div class="settings-container">-->
<!--            <h2>Upload Signature</h2>-->

<!--            <div class="row">-->
<!--                <div class="col-6">-->
<!--                    <div class="card mt-5">-->
<!--                        <div class="card-header">-->
<!--                            <h4 style="margin: 0;">Signatures</h4>-->
<!--                            <div style="display: flex; gap: 8px;">-->
<!--                                <button v-if="uploadSignatures.length > 0" class="btn-danger btn-sm" @click="removeUploadSignature(0)">Remove Signature</button>-->
<!--                                <label v-if="uploadSignatures.length < 1" class="btn-primary btn-sm" style="cursor: pointer;">-->
<!--                                Upload Signature-->
<!--                                <input-->
<!--                                    type="file"-->
<!--                                    accept="image/*"-->
<!--                                    multiple-->
<!--                                    @change="handleSignatureUpload"-->
<!--                                    style="display: none;"-->
<!--                                />-->
<!--                                </label>-->
<!--                            </div>-->
<!--                        </div>-->

<!--                        <div v-if="uploadSignatures.length > 0" class="card-body" style="display: flex; align-items: center; flex-wrap: wrap; gap: 12px; justify-content: center; min-height: 220px;">-->
<!--                            <template >-->
<!--                                <div-->
<!--                                    v-for="(img, index) in uploadSignatures"-->
<!--                                    :key="index"-->
<!--                                    class="signature-item"-->
<!--                                >-->
<!--                                    <img :src="img.blobUrl" alt="Signature" class="signature-image" />-->
<!--                                    &lt;!&ndash; <button class="remove-btn" @click="removeUploadSignature(index)">-->
<!--                                    &times;-->
<!--                                    </button> &ndash;&gt;-->
<!--                                </div>-->
<!--                            </template>-->
<!--                        </div>-->
<!--                        <div v-else style="display: flex; align-items: center; justify-content: center; min-height: 220px;">-->
<!--                            <p style="text-align: center; width: 100%;">-->
<!--                                No signatures uploaded yet.-->
<!--                            </p>-->
<!--                        </div>-->
<!--                    </div>-->
<!--                </div>-->
<!--            </div>-->
<!--        </div>-->


        <div id="dialog-wrapper">
            <vs-dialog v-model="showSignaturePad" width="500px">
                <template #header>
                    <h4 class="not-margin">Draw Signature</h4>
                </template>
                <div class="vs-card-content type-3 p-2">
                    <div class="vs-card" style="flex-direction: column">
                        <div class="vs-card__text vs-col" style="justify-content: center">
                            <vue-signature-pad class="signature-pad profile-ttd" width="100%" height="300px" ref="signaturePad" />
                        </div>
                    </div>
                </div>
                <template #footer>
                    <div class="footer-dialog">
                        <button class="btn-primary w-100" @click="savePad">Save</button>
                        <button class="btn-danger w-100 mt-2" @click="clearPad">Undo</button>
                    </div>
                </template>
            </vs-dialog>
        </div>
    </div>
</template>

<script>
import { mapState } from "vuex";
import Sidebar from "../../components/Settings/SettingsSidebar.vue";

const SIGNATURE_KEY = 'auth.signature';
const STAMP_KEY = 'auth.stamp';

export default {
    name: 'SignaturesSettings',
    components: {
        Sidebar
    },
    computed: {
        ...mapState("settings", ['loading'])
    },
    data() {
        return {
            showSignaturePad: false,
            signatureImage: null,
            uploadSignatures: [],
            stampImages: null,
        }
    },
    mounted() {
        this.signatureImage = localStorage.getItem(SIGNATURE_KEY) ?? null;
        this.setStampImages();
        // this.getSignature();
    },
    methods: {
        clearPad() {
            this.$refs.signaturePad.clearSignature();
        },
        async savePad() {
            const loading = this.$vs.loading({ text: "Loading...", color: "#079FB7" });
            const { isEmpty, data } = this.$refs.signaturePad.saveSignature();

            if (isEmpty) {
                this.$vs.notification({
                    color: 'danger',
                    position: 'bottom-right',
                    title: 'Oops!',
                    text: 'Please draw your signature first!'
                });
                return
            }

            this.$refs.signaturePad.clearSignature();

            await this.$store.dispatch("settings/generateDefaultSignature", { picture: data })
                .then(() => {
                    this.getSignImage();
                    this.signatureImage = localStorage.getItem(SIGNATURE_KEY);
                    this.showSignaturePad = false;
                    this.$vs.notification({
                        color: 'success',
                        position: 'bottom-right',
                        duration: 5000,
                        progress: 'auto',
                        title: "🥳 Yeay...",
                        text: "Signature has been set successfully."
                    });
                })
                .catch(error => {
                    this.$vs.notification({
                        color: 'danger',
                        position: 'bottom-right',
                        title: 'Oops!',
                        text: error
                    });
                    console.error("error", error);
                })
                .finally(() => {
                    loading.close();
                });
        },
        getSignImage() {
            const signature = localStorage.getItem(SIGNATURE_KEY);
            this.imageSign = signature;

            this.openIndexDBConnection();
        },
        openIndexDBConnection() {
            const currentUID = JSON.parse(localStorage.getItem("selectedAccount")).user_detail.id;
            let currentUserData = {
                userId: currentUID,
                ttd: localStorage.getItem(SIGNATURE_KEY)
            };

            let self = this;
            const request = indexedDB.open("SavedStamp");
            request.onsuccess = event => {
                if (request.result.version == 2) {
                    const db = event.target.result;
                    try {
                        self.getStampById(db, currentUID);
                    } catch (error) {
                        self.insertStamp(db, currentUserData);
                    }
                } else {
                    console.warn("IndexDBConnection Failed.");
                }
            };
        },
        getStampById(db, userid) {
            const currentUID = JSON.parse(localStorage.getItem("selectedAccount")).user_detail.id;
            let currentUserData = {
                userId: currentUID,
                ttd: localStorage.getItem(SIGNATURE_KEY)
            };

            self = this;
            const txn = db.transaction("Stamp", "readwrite");
            const store = txn.objectStore("Stamp");
            let query = store.get(userid);
            query.onsuccess = () => {
                try {
                    const dataResult = query.result;
                    dataResult.ttd = localStorage.getItem(SIGNATURE_KEY);
                    const updateStampData = store.put(dataResult, userid);
                } catch (error) {
                    self.insertStamp(db, currentUserData);
                }
            };
        },
        insertStamp(db, data) {
            const txn = db.transaction("Stamp", "readwrite");
            const store = txn.objectStore("Stamp");

            let query = store.put(data, data.userId);
            query.onsuccess = function (event) {
                console.log(event);
            };

            query.onerror = function (event) {
                console.error(event.target.errorCode);
            };

            txn.oncomplete = function () {
                db.close();
            };
        },
        removeSignature() {
            this.signatureImage = null;
            localStorage.removeItem(SIGNATURE_KEY);
        },
        setStampImages() {
            const stampData = localStorage.getItem(STAMP_KEY);
            this.stampImages = stampData ? JSON.parse(stampData) : null;
        },
        async getSignature() {
            const loading = this.$vs.loading({ text: "Loading...", color: "#079FB7" });

            try {
                const response = await this.$store.dispatch("settings/getImageSignature");

                if (response.data && response.data.length > 0) {
                     for (const url of response.data) {
                    const blob = await this.$store.dispatch("settings/getSignBlob", url).then(res => res);
                    console.log(blob)
                    const blobUrl = URL.createObjectURL(blob);
                        this.uploadSignatures.push({ url, blobUrl });
                    }
                }

                this.$vs.notification({
                    color: 'success',
                    position: 'bottom-right',
                    duration: 5000,
                    progress: 'auto',
                    title: "🥳 Yeay...",
                    text: "Get data signature success."
                });
            } catch (error) {
                this.$vs.notification({
                    color: 'danger',
                    position: 'bottom-right',
                    title: 'Oops!',
                    text: error
                });
            } finally {
                loading.close();
            }
        },
        async handleSignatureUpload(event) {
            const loading = this.$vs.loading({ text: "Loading...", color: "#079FB7" });

            const files = event.target.files
            const formData = new FormData()

            for (let i = 0; i < files.length; i++) {
                formData.append('signatures[]', files[i])
            }

             try {
                const response = await this.$store.dispatch("settings/saveImageSignature", { params: formData });

                for (const url of response.data) {
                const blob = await this.$store.dispatch("settings/getSignBlob", url).then(res => res);

                const blobUrl = URL.createObjectURL(blob);
                    this.uploadSignatures.push({ url, blobUrl });
                }

                this.$vs.notification({
                    color: 'success',
                    position: 'bottom-right',
                    duration: 5000,
                    progress: 'auto',
                    title: "🥳 Yeay...",
                    text: "Signature(s) uploaded successfully."
                });
            } catch (error) {
                this.$vs.notification({
                    color: 'danger',
                    position: 'bottom-right',
                    title: 'Oops!',
                    text: error
                });
                console.error("Upload error", error);
            } finally {
                loading.close();
            }
        },
        async removeUploadSignature(index) {
            const loading = this.$vs.loading({ text: "Loading...", color: "#079FB7" });

            const image = this.uploadSignatures[index]

            await this.$store.dispatch("settings/deleteImageSignature", image.url)
                .then(() => {

                    if (image.blobUrl) {
                        URL.revokeObjectURL(image.blobUrl)
                    }

                    this.uploadSignatures.splice(index, 1);

                    this.$vs.notification({
                        color: 'success',
                        position: 'bottom-right',
                        duration: 5000,
                        progress: 'auto',
                        title: "🥳 Yeay...",
                        text: "Stamp has been deleted successfully."
                    });
                })
                .catch(error => {
                    this.$vs.notification({
                        color: 'danger',
                        position: 'bottom-right',
                        title: 'Oops!',
                        text: error
                    });

                    console.error("error", error);
                })
                .finally(() => {
                    loading.close();
                });

        },
        async requestStamp() {
            const loading = this.$vs.loading({ text: "Loading...", color: "#079FB7" });
            await this.$store.dispatch("settings/requestStamp")
                .then(() => {
                    this.setStampImages();
                    this.$vs.notification({
                        color: 'success',
                        position: 'bottom-right',
                        duration: 5000,
                        progress: 'auto',
                        title: "🥳 Yeay...",
                        text: "Stamp has been generated successfully."
                    });
                })
                .catch(error => {
                    this.$vs.notification({
                        color: 'danger',
                        position: 'bottom-right',
                        title: 'Oops!',
                        text: error
                    });
                    console.error("error", error);
                })
                .finally(() => {
                    loading.close();
                });
        },
    }
}
</script>

<style scoped>
.setting {
  height: 100vh; /* atau tinggi yang sesuai */
  overflow-y: auto;
  margin-bottom: 100px;
}

.settings-container {
    margin-left: 285px;
    padding-top: 35px;
    padding-left: 10rem;
    padding-right: 10rem;
}

.card {
    background: white;
    border-radius: 12px;
    border: 1.5px solid #e5e7eb;
    padding: 24px;
    width: 100%;
    box-shadow: 0 1px 1px 0 rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
}

@media (max-width: 600px) {
    .card-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }

    .card-header h4 {
        font-size: 1.1rem;
    }
}

.card-body {
    padding: 16px 0 0 0;
}

.row {
    display: flex;
    flex-wrap: wrap;
    margin-left: -15px;
    margin-right: -15px;
}

.col-6 {
    flex: 0 0 50%;
    max-width: 50%;
    padding-left: 15px;
    padding-right: 15px;
    box-sizing: border-box;
}

.signature-item {
  position: relative;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  width: 120px;
  height: 100px;
  background: #fafafa;
  transition: box-shadow 0.3s;
}

.signature-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.signature-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background-color: white;
}

.remove-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  background: rgba(255, 0, 0, 0.8);
  color: white;
  border: none;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.remove-btn:hover {
  background: red;
}

@media (max-width: 1024px) {
    .settings-container {
        padding-left: 2rem;
        padding-right: 2rem;
    }

    .col-6 {
        flex: 0 0 100%;
        max-width: 100%;
        margin-bottom: 24px;
    }

    .row {
        margin-left: 0;
        margin-right: 0;
    }
}
</style>
