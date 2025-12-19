<template>
    <div class="bottom-sheet">
        <section class="page-header" ref="pageHeader">
            <vs-row type="flex" align="center" class="header-title py-3 mb-4 border-bottom">
                <vs-col class="align-center pl-4" type="flex" justify="flex-start" align="center" w="6">
                    <div style="display: flex; align-items: center">
                        <vs-button @click="gotoPage('/document')" transparent style="padding: 4px 0; margin-right: 15px">
                            <img src="~/assets/icons/close.svg" class="button-circle-icon" />
                        </vs-button>
                        <h3>Sign Document</h3>
                        <h3 v-if="docInfo" class="text-primary">
                            &nbsp;{{ docInfo ? docInfo.title : "" }}
                        </h3>
                    </div>
                </vs-col>
                <vs-col class="align-center pr-4" type="flex" justify="flex-end" align="center" w="6">
                    <vs-button class="p-0 btn-responsive" @click="readFile" v-if="file">
                        <i class="fa fa-files-o mr-2"></i> Choose Page
                    </vs-button>
                </vs-col>
            </vs-row>
        </section>

        <section class="page-content" v-if="showPdfWrapper">
            <vs-row>
                <div class="p-2 content-document">
                    <div class="assign-doc" style="cursor: unset">
                        <div class="vs-card__text" style="width: 100%">
                            <moveable v-if="signature || initialSign" class="moveable" style="width: 198px; height: 69px;" ref="signMoveable" v-bind="moveable"
                                v-on="signature ? { drag: handleDrag, resize: handleResize, scale: handleScale, rotate: handleRotate, warp: handleWarp, pinch: handlePinch } : {}">
                                <div class="sign" ref="sign">
                                    <img ref="signatureImage" style="width: 198px; height: 69px;" :src="signature || initialSign" />
                                </div>
                            </moveable>

                            <pdf :src="src" :page.sync="selectedPage" ref="pdfDoc" style="width: 100%" class="pdf-content"></pdf>
                        </div>
                    </div>
                </div>
                <div class="right-panel">
                    <div class="signature-panel">
                        <div class="tabs-container mb-3">
                            <div class="tabs" ref="tabsContainer">
                                <div class="tab px-2" ref="tab-stamp" :class="{ active: activeTab === 'stamp' }" @click="setActiveTab('stamp')">Stamps</div>
                                <div class="tab px-2" ref="tab-signature" :class="{ active: activeTab === 'signature' }" @click="setActiveTab('signature')">Signature</div>
                                <div class="tab px-2" ref="tab-image" :class="{ active: activeTab === 'image' }" @click="setActiveTab('image')">Images</div>
                            </div>
                        </div>

                        <vs-row v-if="activeTab == 'stamp'">
                            <vs-col w="6" v-for="(stamp, i) in userStampSignature" :key="i" align="center">
                                <div class="signature-wrapper pt-3 pb-1">
                                    <img :src="stamp.stamp" ref="stampSignature" alt="stamp" class="signature-image" @click="selectStamp(stamp.stamp, stamp.type)" />
                                </div>
                            </vs-col>
                        </vs-row>
                        <div v-if="activeTab == 'signature'" class="signature-pad-wrapper">
                            <vue-signature-pad class="signature-pad" width="300px" height="200px" ref="signaturePad" />
                            <div class="mt-2 w-100 signature-btn-wrapper">
                                <button class="btn-outline-primary signature-apply-btn" @click="applySignature">
                                    Apply Signature
                                </button>
                                <button class="btn-danger signature-undo-btn" @click="clearSignaturePad">
                                    Undo
                                </button>
                            </div>
                            <div v-if="userHaveSavedSignature" class="saved-signature-wrapper pt-2 mt-3">
                                <button class="btn-primary w-100 mt-2 saved-signature-btn" @click="applySavedSignature">
                                    Use Saved Signature
                                </button>
                            </div>
                        </div>
                        <vs-row v-if="activeTab == 'image' && uploadSignatures.length > 0">
                            <vs-col w="6" v-for="(stamp, i) in uploadSignatures" :key="i" align="center">
                                <div class="signature-wrapper pt-3 pb-1">
                                    <img :src="stamp.base64" ref="stampSignature" alt="stamp" class="signature-image" @click="selectStamp(stamp.base64, stamp.type)" />
                                </div>
                            </vs-col>
                        </vs-row>
                    </div>
                    <button v-if="signature" class="btn-responsive btn-primary mt-3 w-100" @click="showCertificatePassphrase = !showCertificatePassphrase">
                        <i class="fa fa-paper-plane-o mr-2"></i> Save
                    </button>
                </div>
            </vs-row>
        </section>

        <vs-dialog overflow-hidden scroll prevent-close v-model="isOpenDialog">
            <template #header>
                <h3>Choose Page</h3>
            </template>
            <div class="dialog-panel" ref="dialogDoc">
                <div class="panel" v-for="i in filePages" :key="i">
                    <div @click.prevent="selectPage(i)" class="panel-content">
                        <pdf :src="src" :page="i"></pdf>
                    </div>
                </div>
            </div>
        </vs-dialog>

        <vs-dialog v-model="showCertificatePassphrase">
            <template #header>
                <h4 class="not-margin">
                    Passphrase
                </h4>
            </template>

            <div class="con-form">
                <div class="password-input-container" style="display: flex; align-items: center; gap: 1rem;">
                    <vs-input :type="showPassphrase ? 'text' : 'password'" v-model="passphrase" placeholder="Passphrase" class="passphrase-input w-100" style="flex: 1;"></vs-input>

                    <vs-switch v-model="showPassphrase">
                        <template #off>
                            Hide
                        </template>
                        <template #on>
                            Show
                        </template>
                    </vs-switch>
                </div>

                <div class="footer-dialog mt-2">
                    <button class="btn-primary w-100" @click="saveSignature">Sign Document</button>
                </div>
            </div>
        </vs-dialog>
    </div>
</template>

<script>
import { mapState } from "vuex";
import { Frame } from "scenejs";
import { base64ToFile, storageWithExpire } from "@/others/helpers";
import Moveable from "vue-moveable";
import pdf from "vue-pdf";

const ASSIGNMENT_KEY = "sign:assigned-document";
const ASSET_SIGNHERE = require("~/assets/icons/signherenew.jpeg");
const COPY_RIGHT_LOC = "SIDOARJO, INDONESIA";

export default {
    name: "assign",
    components: {
        Moveable,
        pdf,
    },
    data() {
        return {
            docInfo: null,
            activeTab: 'stamp',
            paperSize: {
                width: 595,
                height: 842,
            },
            file: undefined,
            filePages: undefined,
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
                origin: false,
            },
            ratio: 1,
            ratioY: 1,
            showPdfWrapper: false,
            selectedPage: 1,
            signCoordinate: {
                xAxis: 0,
                yAxis: 0,
                x: 0,
                y: 0,
                width: 0,
                height: 0,
            },
            signature: null,
            signatureType: null,
            src: "",
            paramPost: {},
            paper_top: 0,
            initialSign: null,
            sign: null,
            showCertificatePassphrase: false,
            passphrase: null,
            showPassphrase: false,
            userLocation: COPY_RIGHT_LOC,
            userStampSignature: [],
            uploadSignatures: [],
            userHaveSavedSignature: false,
        };
    },
    computed: {
        ...mapState("authorization", ["accounts", "selectedAccount"]),
        ...mapState("document", ["documentInfo"]),
        ...mapState("settings", ["userStamp"]),
        documentId() {
            return this.$route.params.id;
        },
    },
    mounted() {
        this.setActiveTab(this.activeTab);
        this.getUserLocation();
        this.setUserStamp();
        // this.setUserImageSignature();
        this.getDocumentInfo();
    },
    methods: {
        gotoPage(target) {
            this.$router.push(target);
        },
        setActiveTab(index) {
            this.activeTab = index;
            this.$nextTick(() => {
                this.updateTabIndicator();
            });
        },
        updateTabIndicator() {
            const tabsContainer = this.$refs.tabsContainer;
            const activeTabElement = this.$refs[`tab-${this.activeTab}`];

            if (tabsContainer && activeTabElement) {
                const tabRect = activeTabElement.getBoundingClientRect();
                const containerRect = tabsContainer.getBoundingClientRect();

                const tabWidth = tabRect.width;
                const tabOffset = tabRect.left - containerRect.left;

                tabsContainer.style.setProperty('--tab-width', `${tabWidth}px`);
                tabsContainer.style.setProperty('--tab-offset', `${tabOffset}px`);
            }
        },
        async getDocumentInfo() {
            const loading = this.$vs.loading({ text: "Preparing document...", color: "#079FB7" });
            await this.$store.dispatch("document/getDocumentInfo", {
                id: this.documentId,
                sign: true,
            });
            this.docInfo = this.documentInfo;
            let approver = this.documentInfo.approvers.find((e) => {
                return e.signer_user_id === this.selectedAccount.user_detail.id;
            });

            this.sign = JSON.parse(approver.signature_description);

            await this.setPdfAssigned(this.documentInfo.document_url);

            if (this.sign.length > 0) {
                this.initialSign = ASSET_SIGNHERE;
            }

            this.paper_top = this.$refs.pageHeader.clientHeight + 30 + 15 + 8;

            setTimeout(async () => {
                await this.readFile();
                this.showPdfWrapper = true;
                loading.close();
            }, 1500);
        },
        async setPdfAssigned(url) {
            try {
                const response = await this.$axios.get(url, {
                    responseType: "blob",
                });

                const blob = response.data;
                const reader = new FileReader();
                reader.onload = () => {
                    storageWithExpire.set(ASSIGNMENT_KEY, {
                        file: reader.result,
                        fileName: this.docInfo.title,
                    });
                };

                reader.onerror = (error) => {
                    console.error("FileReader error:", error);
                    this.$vs.notification({
                        color: "danger",
                        position: "bottom-right",
                        duration: 5000,
                        progress: "auto",
                        title: "😥 Oops...",
                        text: "Something went wrong when we're trying to load the document...",
                    });
                };

                reader.readAsDataURL(blob);
            } catch (error) {
                console.error("Failed to load PDF.");
                this.$vs.notification({
                    color: "danger",
                    position: "bottom-right",
                    duration: 5000,
                    progress: "auto",
                    title: "😥 Oops...",
                    text: "Something went wrong when we're trying to load the document...",
                });
            }
        },
        async readFile(e, isOpen = true) {
            const loading = this.$vs.loading({
                text: "Preparing document...",
                color: "#079FB7",
            });

            const DOC_FILE = storageWithExpire.get(ASSIGNMENT_KEY) || {};
            const file = this.$route.params.file;
            if (typeof file !== "undefined" && file !== "") {
                await this.handleFile(file, true, isOpen);
            } else if (DOC_FILE.file) {
                this.src = pdf.createLoadingTask(DOC_FILE.file);
                this.file = base64ToFile(DOC_FILE.file, DOC_FILE.fileName);
                await this.loadPDF(isOpen);
            }

            loading.close();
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
                            fileName: file.name,
                        });
                    }

                    that.src = pdf.createLoadingTask(reader.result);
                    that.file = file;
                    that.loadPDF(isOpen);
                };
            };
            request.send();
        },
        async loadPDF(isOpen = true) {
            const loading = this.$vs.loading({ text: "Load document data...", color: "#079FB7" });

            let pdf = await this.src.promise;
            this.filePages = pdf.numPages;

            this.isOpenDialog = isOpen;
            loading.close();
        },
        getUserLocation() {
            const cacheKey = "user-location";

            const cachedLocation = storageWithExpire.get(cacheKey);
            if (cachedLocation) {
                this.userLocation = cachedLocation;
                return;
            }

            this.userLocation = "-";

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const lat = position.coords.latitude;
                        const lon = position.coords.longitude;

                        const response = await fetch(
                            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=id`
                        );
                        const data = await response.json();

                        let address = data.address || {};
                        let district = address.suburb || address.village || "";
                        let city = address.city || address.town || address.county || "";
                        let province = address.state || "";
                        let country = address.country || "";

                        let locationString = [district, city, province, country]
                            .filter(Boolean)
                            .join(", ");

                        this.userLocation = locationString;

                        storageWithExpire.set(cacheKey, locationString);
                    } catch (error) {
                        this.userLocation = "-";
                    }
                },
                (error) => {
                    console.error("Geolocation error:", error);
                    this.userLocation = "-";
                }
            );
        },
        async selectPage(page) {
            this.selectedPage = page;
            this.readFile(null, false);
            if (this.sign.length > 0) {
                this.$nextTick(() => {
                    this.signPositionDocument(page);
                });
            }
        },
        signPositionDocument(page) {
            this.$refs.pdfDoc.$forceUpdate();
            const paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect();
            const getPage = this.sign.find((item) => item.page == this.selectedPage);

            this.ratio = (paper.width / getPage.width_paper) * 1;
            this.ratioY = (paper.height / getPage.height_paper) * 1;
            this.paperSize.width = getPage.width_paper;
            this.paperSize.height = getPage.height_paper;

            this.signCoordinate.width = getPage.width * this.ratio;
            this.signCoordinate.height = getPage.height * this.ratioY;
            this.signCoordinate.xAxis = getPage.x_axis * this.ratio;
            this.signCoordinate.yAxis = getPage.y_axis * this.ratioY;

            let xAxisDifference = 69;
            let yAxisDifference = 15;

            let left = (this.signCoordinate.xAxis + this.signCoordinate.width - getPage.width) - xAxisDifference;
            let top = (paper.height - this.signCoordinate.yAxis - this.signCoordinate.height) + yAxisDifference;

            let frame = new Frame({
                width: this.signCoordinate.width + "px",
                height: this.signCoordinate.height + "px",
                left: left + "px",
                top: top + "px",
                position: "absolute",
                "z-index": 100,
            });

            const target = this.$refs.signMoveable.moveable.target;
            const sign = this.$refs.sign;
            const signImage = this.$refs.signatureImage;

            target.style.cssText = frame.toCSSText();
            target.style.width = this.signCoordinate.width + "px";
            target.style.height = this.signCoordinate.height + "px";

            sign.style.width = this.signCoordinate.width + "px";
            sign.style.height = this.signCoordinate.height + "px";

            signImage.style.width = "100%";
            signImage.style.height = "100%";

            this.$refs.signMoveable.updateRect();
        },
        handleDrag(ev) {
            const sign = this.$refs.signMoveable.getRect();
            const paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect();
            var that = this;
            this.$refs.pdfDoc.pdf.forEachPage(function (page) {
                if (page._pageIndex + 1 == that.selectedPage) {
                    that.paperSize = {
                        width:
                            page._pageInfo.rotate == 270 &&
                                page._pageInfo.view[2] < page._pageInfo.view[3]
                                ? page._pageInfo.view[3]
                                : page._pageInfo.view[2],
                        height:
                            page._pageInfo.rotate == 270 &&
                                page._pageInfo.view[2] < page._pageInfo.view[3]
                                ? page._pageInfo.view[2]
                                : page._pageInfo.view[3],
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
        setCoordinate(paper, el) {
            this.signCoordinate.width = el.width;
            this.signCoordinate.height = el.height;
            this.signCoordinate.xAxis = el.left - paper.left;
            this.signCoordinate.yAxis = paper.height + this.paper_top - (el.height + el.top);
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
                ratioY: this.ratioY,
            };
        },
        blobToBase64(blob) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();

                reader.onloadend = () => resolve(reader.result);
                reader.onerror = reject;

                reader.readAsDataURL(blob); // hasilnya: data:image/png;base64,xxx...
            });
        },
        async setUserImageSignature() {
            try {
                const response = await this.$store.dispatch("settings/getImageSignature");

                if (response.data && response.data.length > 0) {
                    for (const url of response.data) {
                        const blob = await this.$store.dispatch("settings/getSignBlob", url).then(res => res);
                        const base64 = await this.blobToBase64(blob);
                        const blobUrl = URL.createObjectURL(blob);

                        this.uploadSignatures.push({
                            url,
                            blobUrl,
                            base64,
                            type: 'stamp'
                        });
                    }

                    console.log(this.uploadSignatures);
                }
            } catch (error) {
                this.$vs.notification({
                    color: 'danger',
                    position: 'bottom-right',
                    title: 'Oops!',
                    text: error
                });
            } finally {}
        },
        setUserStamp() {
            let stamps = localStorage.getItem("auth.stamp");
            this.userHaveSavedSignature = localStorage.getItem("auth.signature") ? true : false;
            console.log(stamps);
            if (stamps) {
                this.userStampSignature = JSON.parse(stamps);
            } else {
                this.requestDefaultStamp();
            }
        },
        async requestDefaultStamp() {
            await this.$store.dispatch("settings/requestStamp");
            this.userStampSignature = JSON.parse(this.userStamp);
        },
        selectStamp(stamp, type) {
            this.signature = stamp;
            this.signatureType = type;
        },
        async applySignature() {
            const { isEmpty, data } = this.$refs.signaturePad.saveSignature();
            if (isEmpty) {
                this.$vs.notification({
                    color: "danger",
                    position: "bottom-right",
                    duration: 5000,
                    progress: "auto",
                    title: "😥 Oops...",
                    text: "Looks like we're missing one thing! To complete this, you'll need to draw your signature first.",
                });
                return;
            }
            this.signature = data;
            this.$refs.signaturePad.clearSignature();
        },
        clearSignaturePad() {
            this.$refs.signaturePad.clearSignature();
        },
        applySavedSignature() {
            this.signature = localStorage.getItem("auth.signature");
        },
        async saveSignature() {
            let tempDoc = JSON.parse(localStorage.getItem(ASSIGNMENT_KEY));
            const loading = this.$vs.loading({ text: "Finalizing and saving your signed document...", color: "#079FB7" });

            let params = {
                width: this.signCoordinate.width / this.ratio,
                height: this.signCoordinate.height / this.ratio,
                x_axis: this.signCoordinate.xAxis / this.ratio,
                y_axis: this.signCoordinate.yAxis / this.ratioY,
                ratio: this.ratio,
                ratioY: this.ratioY,
                page: this.selectedPage,
                note: null,
                signature_stamp: base64ToFile(this.signature, "signature.png"),
                signature_type: this.signatureType,
                pdf_file: base64ToFile(tempDoc.value.file, "document.pdf"),
                location: this.userLocation,
                passphrase: this.passphrase,
            };

            this.showCertificatePassphrase = false;
            await this.$store
                .dispatch("document/approveDocument", { params, id: this.$route.params.id })
                .then(({ data: { data } }) => {
                    loading.close();
                    this.$nextTick(() => {
                        this.$router.replace({
                            name: "document-id",
                            params: {
                                status: 200,
                                message: "The document has been signed...",
                            },
                        });
                    });
                })
                .catch((err) => {
                    loading.close();
                    let errorMessage = "Something went wrong when we're trying to sign this document...";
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
                });
        },
    },
    beforeRouteLeave(to, from, next) {
        this.isOpenDialog = false;
        localStorage.removeItem(ASSIGNMENT_KEY);
        next();
    },
};
</script>

<style scoped>
.bottom-sheet {
    background-color: #ececec;
    min-height: calc(100vh - 60px);
    padding-bottom: 100px;
}

.page-header {
    background-color: #ffffff;
}

.pdf-content {
    width: 100%;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    background: #fff;
    margin-bottom: 24px;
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

.moveable {
    z-index: 100;
    position: absolute;
    /* width: 198px; */
    /* height: 69px; */
}

/* .moveable .sign img {
    width: 198px;
    height: 69px;
} */

.content-document {
    width: 70%;
}

@media (max-width: 768px) {
    .content-document {
        width: 100%;
    }
}

.con-content .vs-card__text {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #ececec !important;
}

@media (max-width: 425px) {
    .btn-responsive {
        width: 100%;
    }
}

.tabs-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e5e7eb;
}

.tabs {
    display: flex;
    gap: 24px;
    position: relative;
}

.tabs::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background-color: #079FB7;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform: translateX(var(--tab-offset, 0));
    width: var(--tab-width, 0);
}

.tab {
    padding: 12px 0;
    font-size: 14px;
    color: #6b7280;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: color 0.2s;
    position: relative;
}

.tab.active {
    color: #079FB7;
    font-weight: 500;
}

.right-panel {
    width: 28.5%;
    margin-top: 0.5rem;
}

.signature-panel {
    border-radius: 8px;
    background-color: #ffffff;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    padding: 0.5rem 1.5rem 1.5rem 1.5rem;
}

.divider {
    border-top: 1px solid #ececec;
}

.signature-wrapper {
    width: 95%;
    border: 1px solid #cecece;
    border-radius: 8px;
    cursor: pointer;
}

.signature-wrapper:hover {
    background-color: #ededed;
}

.signature-image {
    width: 90%;
    height: auto;
}

.signature-pad-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

.signature-pad {
    width: 300px;
    height: 200px;
    border: 1px solid #d1d1d1;
    border-radius: 8px;
    background-color: #f6f6f6;
}

.signature-btn-wrapper {
    display: flex;
    gap: 10px;
}

.signature-apply-btn {
    width: 60%;
}

.signature-undo-btn {
    width: 40%;
}

.saved-signature-wrapper {
    border-top: 1px solid #cecece;
    width: 100%;
}
</style>
