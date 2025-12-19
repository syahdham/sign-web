<template>
    <vs-dialog v-model="isDialogVisible" class="download-dialog">
        <template #header>
            <h4 class="not-margin">
                Document Download
            </h4>
        </template>

        <div>
            <p class="mb-3">Select the files you want to download</p>
            <vs-checkbox color="#079FB7" v-model="selectedFile.signedDocument">
                Signed Document
            </vs-checkbox>
            <vs-checkbox color="#079FB7" v-model="selectedFile.auditTrail">
                Audit Trail
            </vs-checkbox>
        </div>

        <template #footer>
            <div class="footer-dialog">
                <button class="btn-primary" @click="processDownload">
                    Download
                </button>
            </div>
        </template>
    </vs-dialog>
</template>

<script>
export default {
    name: "DocumentDownloadDialog",
    props: {
        active: {
            type: Boolean,
            required: true
        },
        document: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            dataLoaded: false,
            selectedFile: {
                signedDocument: false,
                auditTrail: false,
            }
        }
    },
    computed: {
        isDialogVisible: {
            get() {
                return this.active;
            },
            set(value) {
                this.$emit('update:active', value);
            }
        }
    },
    watch: {
        active: {
            immediate: true,
            async handler() {
                this.selectedFile = {
                    signedDocument: false,
                    auditTrail: false,
                }
            }
        }
    },
    methods: {
        async processDownload() {
            const loading = this.$vs.loading({
                text: "Preparing download...",
                color: "#079FB7"
            });

            this.$emit('update:active', false);

            try {
                await this.$store.dispatch("document/downloadDocument", {
                    id: this.document.id,
                    selected: this.selectedFile
                });

                this.$vs.notification({
                    color: 'success',
                    position: 'bottom-right',
                    duration: 5000,
                    progress: 'auto',
                    title: "🥳 Yeay...",
                    text: "Your document is being downloaded."
                });
            } catch (err) {
                let errorMessage = "Something went wrong when we're trying to download this document...";
                if (err.response && err.response.data && err.response.data.message) {
                    errorMessage = err.response.data.message;
                }

                this.$vs.notification({
                    color: "danger",
                    position: "bottom-right",
                    duration: 5000,
                    progress: "auto",
                    title: "😥 Oops...",
                    text: errorMessage,
                });

                console.error(err);
            } finally {
                loading.close();
            }
        }
    }
}
</script>

<style scoped>
.footer-dialog {
    display: flex;
    justify-content: flex-end;
    padding-bottom: 10px;
}
</style>