<template>
    <div class="bottom-sheet">
        <section class="page-header" ref="pageHeader">
            <vs-row type="flex" align="center" class="header-title py-3 mb-4 border-bottom">
                <vs-col class="align-center pl-4" type="flex" justify="flex-start" align="center" w="6">
                    <h3>Sign Position for <span class="doc-title">{{ docName }}</span></h3>
                </vs-col>
                <vs-col class="align-center pr-4" type="flex" justify="flex-end" align="center" w="6">
                    <vs-button class="p-0 btn-responsive" @click="readFile" v-if="file">
                        <i class="fa fa-files-o mr-2"></i> Choose Page
                    </vs-button>
                    <vs-button class="p-0 btn-responsive" @click="saveSignature" success border>
                        <i class="fa fa-paper-plane-o mr-2"></i> Save
                    </vs-button>
                </vs-col>
            </vs-row>
        </section>

        <section id="selecPage" v-if="isOpenDialog">
            <div class="dialog-panel" ref="dialogDoc">
                <div class="panel" v-for="i in filePages" :key="i">
                    <div @click.prevent="selectPage(i)" class="panel-content">
                        <pdf :src="src" :page="i"></pdf>
                    </div>
                </div>
            </div>
        </section>

        <section class="page-content" v-else>
            <vs-row v-if="!file" type="flex" justify="center" align="center" style="height: 50vh; max-height: 100%; flex-flow: column;">
                <empty-document :action="readFile" title="Please select page first."></empty-document>
            </vs-row>

            <vs-row v-else>
                <div class="vs-card-content type-3 p-2 mx-4 content-document">
                    <div class="vs-card assign-doc" style="cursor: unset;">
                        <div class="vs-card__text" style="width: 100%;">
                            <moveable v-if="signature" class="moveable" ref="signMoveable" v-bind="moveable" @drag="handleDrag" @resize="handleResize" @scale="handleScale" @rotate="handleRotate" @warp="handleWarp" @pinch="handlePinch">
                                <div class="sign" ref="sign">
                                    <img :src="signature" />
                                </div>
                            </moveable>
                            <pdf :src="src" :page="selectedPage" ref="pdfDoc" style="width: 100%;"></pdf>
                        </div>
                    </div>
                </div>
            </vs-row>
        </section>

        <vs-dialog v-model="errorDialog">
            <template #header>
                <h4 class="not-margin">Oops!!!</h4>
            </template>
            <div class="flex">
                <span>{{ errorMessage }}</span>
            </div>
            <template #footer>
                <div class="footer-dialog">
                    <vs-button transparent class="ml-auto" @click="errorDialog = false">
                        Ok
                    </vs-button>
                </div>
            </template>
        </vs-dialog>

        <fieldset style="display: none;">
            <input @change="onChangeFileEmpty" type="file" ref="emptyDoc" accept="application/pdf" />
        </fieldset>
    </div>
</template>

<script>
import { base64ToFile, storageWithExpire } from "@/others/helpers";
import Moveable from "vue-moveable";
import pdf from "vue-pdf";

const ASSIGNMENT_KEY = "create:signature-position";
const ASSET_PEN = require("~/assets/icons/pencil.svg");
const ASSET_SIGNHERE = require("~/assets/icons/signherenew.jpeg");
const COPY_RIGHT = "SIGNED WITH ONEGASIGN APPS";
const COPY_RIGHT_LOC = "SIDOARJO, INDONESIA";

export default {
    name: "assign",
    components: {
        Moveable,
        pdf
    },
    data() {
        return {
            paperSize: {
                width: 595,
                height: 842
            },
            assetPen: ASSET_PEN,
            cert: null,
            certKey: null,
            docName: "",
            file: undefined,
            filePages: undefined,
            isLoadingPdf: false,
            isOpenDialog: false,
            moveable: {
                draggable: true,
                throttleDrag: 1,
                resizable: false,
                throttleResize: 1,
                keepRatio: false,
                scalable: true,
                throttleScale: 0.01,
                rotatable: true,
                throttleRotate: 0.2,
                pinchable: true,
                origin: false
            },
            previewOffset: {
                x: 0,
                y: 0,
                width: 0,
                height: 0
            },
            ratio: 1,
            ratioY: 1,
            selectedPage: 1,
            signCoordinate: {
                xAxis: 0,
                yAxis: 0,
                x: 0,
                y: 0,
                width: 0,
                height: 0
            },
            signature: ASSET_SIGNHERE,
            src: "",
            paramPost: {},
            paper_top: 0,
            showStempel: false,
            defaultStempel: "",
            listStempel: false,
            ttd: {},
            stamp: "",
            stamp2: "",
            stamp3: "",
            stamp4: "",
            barcode_stamp: "",
            barcode_stamp2: "",
            barcode_stamp3: "",
            barcode_stamp4: "",
            isBack: false,
            errorDialog: false,
            errorMessage: "",
            multiSignAlert: false,
            isStampP12: false
        };
    },
    computed: {
        urlDoc() {
            return localStorage.getItem("url_document_sign") || "";
        }
    },
    mounted() {
        this.readFile();
        this.paper_top = this.$refs.pageHeader.clientHeight + 30 + 15 + 8;
    },
    methods: {
        gotoPage(target) {
            this.$router.push(target);
        },
        saveStempelImage(e, type) {
            if (type == "stampP12") {
                this.isStampP12 = true;
            } else {
                this.isStampP12 = false;
            }
            const savedStempel = e.target.src;
            this.signature = savedStempel;
            this.$nextTick(() => {
                const sign = this.$refs.signMoveable.getRect();
                const paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect();
                this.setCoordinate(paper, sign);
            });
            this.showStempel = false;
            this.listStempel = false;
        },
        saveStempelButton(type) {
            if (type == "stampP12") {
                this.isStampP12 = true;
            } else {
                this.isStampP12 = false;
            }
            const stempelSrcFromButton = this.$refs.defaultStempelRefs.getAttribute(
                "src"
            );
            this.signature = stempelSrcFromButton;
            this.$nextTick(() => {
                const sign = this.$refs.signMoveable.getRect();
                const paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect();
                this.setCoordinate(paper, sign);
            });
            this.showStempel = false;
            this.listStempel = false;
        },
        stampPad() {
            this.showStempel = true;
            this.defaultStempel = localStorage.getItem("defaultSignature");
        },
        showStempelList() {
            this.showStempel = false;
            this.listStempel = true;
        },
        handleDrag(ev) {
            const sign = this.$refs.signMoveable.getRect();
            const paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect();
            var that = this;
            this.$refs.pdfDoc.pdf.forEachPage(function (page) {
                if (page._pageIndex + 1 == that.selectedPage) {
                    that.paperSize = {
                        width: page._pageInfo.view[2],
                        height: page._pageInfo.view[3]
                    };
                }
            });
            this.setCoordinate(paper, sign);

            let { target, transform } = ev;
            target.style.transform = transform;
        },
        handleResize({ target, width, height, delta }) {
            delta[0] && (target.style.width = `${width}px`);
            delta[1] && (target.style.height = `${height}px`);
        },
        handleScale({ target, transform, scale }) {
            target.style.transform = transform;
        },
        handleRotate({ target, dist, transform }) {
            target.style.transform = transform;
        },
        handleWarp({ target, transform }) {
            target.style.transform = transform;
        },
        handlePinch({ target }) { },
        handleEmpty() {
            this.$refs.emptyDoc.click();
        },
        async handleFile(file, isSave = false, isOpen = true) {
            const that = this;
            const request = new XMLHttpRequest();
            request.open("GET", file, true);
            request.responseType = "blob";
            request.onload = function () {
                let reader = new FileReader();
                reader.readAsDataURL(request.response);
                reader.onload = () => {
                    if (isSave) {
                        storageWithExpire.set(ASSIGNMENT_KEY, {
                            file: reader.result,
                            fileName: file.name
                        });
                    }

                    that.docName = file.name || "";
                    that.src = pdf.createLoadingTask(reader.result);
                    that.file = file;
                    that.loadPDF(isOpen);
                };
            };
            request.send();
        },
        async readFile(e, isOpen = true) {
            const DOC_FILE = storageWithExpire.get(ASSIGNMENT_KEY) || {};
            if (DOC_FILE.file) {
                this.src = pdf.createLoadingTask(DOC_FILE.file);
                this.file = base64ToFile(DOC_FILE.file, DOC_FILE.fileName);
                this.docName = DOC_FILE.fileName;
                await this.loadPDF(isOpen);
            }
        },
        async loadPDF(isOpen = true) {
            const loading = this.$vs.loading({
                text: "Loading..."
            });
            let pdf = await this.src.promise;
            this.filePages = pdf.numPages;
            this.isOpenDialog = isOpen;
            loading.close();
        },
        onChangeFileEmpty(e) {
            const file = e.target.files[0];
            this.selectedPage = 1;
            this.handleFile(file, true);
        },
        selectPage(page) {
            this.selectedPage = page;
            this.readFile(null, false);
        },

        clearPad() {
            this.$refs.signaturePad.clearSignature();
            const { isEmpty, data } = this.$refs.signaturePad.saveSignature();
            this.signature = data;
        },
        savePad() {
            this.isStampP12 = false;
            const { isEmpty, data } = this.$refs.signaturePad.saveSignature();
            this.signature = data;
            this.$refs.signaturePad.clearSignature();

            if (!this.signature) {
                this.$toast.error("Harap isi kolom tanda tangan", {
                    duration: 5000
                });
                return false;
            }

            location.href = "#title-page";
            this.$nextTick(() => {
                const sign = this.$refs.signMoveable.getRect();
                const paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect();
                this.setCoordinate(paper, sign);
            });
        },

        setCoordinate(paper, el) {
            this.signCoordinate.width = el.width;
            this.signCoordinate.height = el.height;
            this.signCoordinate.xAxis = el.left - paper.left;
            this.signCoordinate.yAxis =
                paper.height + this.paper_top - (el.height + el.top);
            this.ratio = (paper.width / this.paperSize.width) * 1;
            this.ratioY = (paper.height / this.paperSize.height) * 1;
            this.paramPost = {
                scrollY: window.scrollY,
                paper_width: paper.width,
                paper_height: paper.height,
                paper_top: this.paper_top,
                sign_width: el.width,
                sign_height: el.height,
                sign_top: el.top,
                x_axis: this.signCoordinate.xAxis,
                y_axis: this.signCoordinate.yAxis,
                ratio: this.ratio,
                ratioY: this.ratioY
            };
        },

        async saveSignature() {
            const loading = this.$vs.loading({
                text: "Loading..."
            });

            let params = {
                width: this.signCoordinate.width / this.ratio,
                height: this.signCoordinate.height / this.ratio,
                x_axis: this.signCoordinate.xAxis / this.ratio,
                y_axis: this.signCoordinate.yAxis / this.ratioY,
                ratio: this.ratio,
                ratioY: this.ratioY,

                page: this.selectedPage,
                note: COPY_RIGHT,

                width_paper: this.paperSize.width,
                height_paper: this.paperSize.height
            };

            await this.$store
                .dispatch("document/signPosition", params)
                .then(() => {
                    loading.close();
                    this.$emit("close");
                })
                .catch(err => {
                    loading.close();
                    this.errorDialog = true;
                    this.errorMessage = "Error : " + err.response.data.message;
                });
        },
        cancelDocument(e, target = "/document/" + this.$route.params.id) {
            localStorage.removeItem("is_multiple_sign");
            localStorage.removeItem("url_document_sign");
            this.$router.push(target);
        },
        finishSignDocument() {
            localStorage.removeItem("is_multiple_sign");
            localStorage.removeItem("url_document_sign");
            this.$nextTick(() => {
                this.$router.replace({
                    name: "document-id",
                    params: {
                        status: 200,
                        message: "Berhasil menandatangani dokumen"
                    }
                });
            });
        }
    },
    beforeRouteLeave(to, from, next) {
        this.isOpenDialog = false;
        localStorage.removeItem(ASSIGNMENT_KEY);
        next();
    }
};
</script>

<style scoped>
.bottom-sheet {
    background-color: #ececec;
    min-height: calc(100vh - 60px);
    padding-bottom: 100px;
}

.page-header {
    background-color: #FFFFFF;;
}

.doc-title {
    color: #079FB7;
}


.vs-card-content.type-3 .assign-doc:hover {
    transform: none;
}

.dialog-panel {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    justify-content: space-evenly;
    align-items: flex-start;
}

.panel {
    display: flex;
    justify-content: center;
    align-items: center;
    width: calc(30% - 1em);
    border: 1px solid #1e1e1e;
    margin: 1em;
    border-radius: 10px;
    cursor: pointer;
}

.panel-content {
    padding: 1em;
}

.signature-pad {
    width: 300px;
    height: 200px;
    border: 1px solid #1e1e1e;
}

.signature-action {
    display: flex;
    justify-content: space-between;
    width: 100%;
}

.moveable {
    z-index: 100;
    position: absolute;
    width: 133px;
    height: 50px;
}

.moveable .sign img {
    width: 100%;
    height: 50px;
}

.footer-action {
    width: 100%;
    bottom: 5%;
    left: 88%;
}

.w-100 {
    width: 100%;
}

.content-document {
    width: 70%;
}

.content-sign {
    width: 30%;
}

@media (max-width: 768px) {
    .content-document {
        width: 100%;
    }

    .content-sign {
        width: 100%;
    }
}

.con-content .vs-card__text {
    display: flex;
    justify-content: center;
    align-items: center;
}

.con-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
}

.con-footer>>>.vs-button {
    margin: 0;
    padding: 0.3em;
    min-width: 20%;
}

.con-footer .vs-button~.vs-button {
    margin-left: 10px;
}

.top-panel {
    display: none !important;
}

@media (max-width: 425px) {
    .top-panel {
        display: flex !important;
    }

    .btn-responsive {
        width: 100%;
    }
}
</style>
