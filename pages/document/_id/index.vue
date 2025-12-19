<template>
    <div>
        <div class="container">
            <div class="header-row sticky-top header-title py-2 pr-2" style="display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center;">
                    <vs-button @click="gotoPage('/document')" transparent style="padding: 4px 0; margin-right: 15px">
                        <img src="~/assets/icons/back.svg" class="button-circle-icon" />
                    </vs-button>
                    <h3 v-if="docInfo">{{ docInfo.title }}</h3>
                </div>
                <div style="display: flex; align-items: center;" class="pt-2">
                    <vs-button v-if="docInfo && docInfo.conditions.canSignDocument" @click="gotoPage('/document/' + documentId + '/sign')" color="#079FB7">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#ffffff" class="mr-2 text-subtle dark:text-dark-subtle" viewBox="0 0 24 24">
                            <path
                                d="M16.4798956,21.0019578 L16.75,21 C17.9702352,21 18.6112441,21.5058032 19.4020627,22.7041662 L19.7958278,23.3124409 C20.1028266,23.766938 20.2944374,23.9573247 20.535784,24.0567929 C20.9684873,24.2351266 21.3271008,24.1474446 22.6440782,23.5133213 L23.0473273,23.3170319 C23.8709982,22.9126711 24.4330286,22.6811606 25.0680983,22.5223931 C25.4699445,22.4219316 25.8771453,22.6662521 25.9776069,23.0680983 C26.0780684,23.4699445 25.8337479,23.8771453 25.4319017,23.9776069 C25.0371606,24.0762922 24.6589465,24.2178819 24.1641364,24.4458997 L23.0054899,25.0032673 C21.4376302,25.7436944 20.9059009,25.8317321 19.964216,25.4436275 C19.3391237,25.1860028 18.9836765,24.813298 18.4635639,24.0180227 L18.2688903,23.7140849 C17.7071112,22.8288731 17.4057794,22.5384538 16.8688444,22.5036655 L16.75,22.5 C16.2017306,22.5 16.0933104,22.5684572 14.009281,24.1150241 C12.2670395,25.4079488 10.9383359,26.0254984 9.24864243,26.0254984 C7.18872869,26.0254984 5.24773367,25.647067 3.43145875,24.8905363 L6.31377803,24.2241784 C7.25769404,24.4250762 8.23567143,24.5254984 9.24864243,24.5254984 C10.5393035,24.5254984 11.609129,24.0282691 13.1153796,22.9104743 L14.275444,22.0545488 C15.5468065,21.1304903 15.8296113,21.016032 16.4798956,21.0019578 L16.4798956,21.0019578 Z M22.7770988,3.22208979 C24.4507223,4.8957133 24.4507566,7.60916079 22.7771889,9.28281324 L21.741655,10.3184475 C22.8936263,11.7199657 22.8521526,13.2053774 21.7811031,14.279556 L18.7800727,17.2805874 L18.7800727,17.2805874 C18.4870374,17.5733384 18.0121637,17.573108 17.7194126,17.2800727 C17.4266616,16.9870374 17.426892,16.5121637 17.7199273,16.2194126 L20.7188969,13.220444 C21.2039571,12.7339668 21.2600021,12.1299983 20.678941,11.3818945 L10.0845437,21.9761011 C9.78635459,22.2743053 9.41036117,22.482705 8.99944703,22.5775313 L2.91864463,23.9807934 C2.37859061,24.1054212 1.89457875,23.6214094 2.0192066,23.0813554 L3.42247794,17.0005129 C3.51729557,16.5896365 3.72566589,16.2136736 4.0238276,15.9154968 L16.7165019,3.22217992 C18.3900415,1.54855555 21.1034349,1.54851059 22.7770988,3.22208979 Z M17.7771889,4.28281324 L5.08451462,16.9761302 C4.98512738,17.0755224 4.91567061,17.2008434 4.88406473,17.3378022 L3.7506248,22.2493752 L8.66215777,21.1159445 C8.79912915,21.0843357 8.92446029,21.0148692 9.02385665,20.9154678 L21.7165019,8.22217992 C22.8043063,7.13432049 22.8042862,5.37060478 21.7164588,4.2827701 C20.6285914,3.19496507 18.8649506,3.19499653 17.7771889,4.28281324 Z">
                            </path>
                        </svg>
                        Sign Document
                    </vs-button>
                </div>
            </div>

            <div class="document-detail">
                <div class="pdf-container">
                    <div class="pdf-wrapper px-10">
                        <pdf class="pdf-content" v-for="i in pdf.numPages" :key="i" :src="pdf.src" :page="i" style="width: 100%;"></pdf>
                    </div>
                </div>

                <div class="document-info">
                    <div class="info-header">
                        <h3 class="info-title">Document Information</h3>
                    </div>

                    <div class="tabs-container mt-3">
                        <div class="tabs" ref="tabsContainer">
                            <div class="tab px-2" ref="tab-detail" :class="{ active: activeTab === 'detail' }" @click="setActiveTab('detail')">Detail</div>
                            <div class="tab px-2" ref="tab-recipient" :class="{ active: activeTab === 'recipient' }" @click="setActiveTab('recipient')">Recipient(s)</div>
                        </div>
                    </div>

                    <div class="pt-3" v-if="showDocInfo">
                        <div class="tab-section" v-show="activeTab == 'detail'">
                            <div class="section-header mb-4">
                                <h4 class="section-title">Overview</h4>
                                <div class="history-tab" @click="dialogHistoryActive = !dialogHistoryActive">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M8 4v4l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                                        <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5" />
                                    </svg>
                                    History
                                </div>
                                <DocumentHistoryDialog 
                                    :active="dialogHistoryActive" 
                                    :document="docInfo"
                                    @update:active="dialogHistoryActive = !dialogHistoryActive" 
                                />
                            </div>

                            <div class="info-item">
                                <label class="info-label">Sender</label>
                                <div class="owner-info">
                                    <vs-avatar size="43" circle color="#079FB7">
                                        <img v-if="docInfo.sender.user_profile.profile_picture" :src="docInfo.sender.user_profile.profile_picture" style="width: 4em; height: 4em;" alt="" />
                                        <template #text v-if="!docInfo.sender.user_profile.profile_picture">
                                            {{ docInfo.sender.name }}
                                        </template>
                                    </vs-avatar>
                                    <span class="owner-name">{{ docInfo.sender.name }}</span>
                                </div>
                            </div>

                            <div class="info-item">
                                <label class="info-label">Document Title</label>
                                <div class="info-value">{{ docInfo.title }}</div>
                            </div>

                            <div class="info-item">
                                <label class="info-label">Document Status</label>
                                <div class="info-value">{{ docInfo.status_text }}</div>
                            </div>

                            <div class="info-item">
                                <label class="info-label">Uploaded At</label>
                                <div class="info-value">{{ formatDate(docInfo.created_at) }}</div>
                            </div>

                            <div class="info-item">
                                <label class="info-label">Document Category</label>
                                <div class="info-value">
                                    <span class="doc-category" :class="docInfo.document_category + '-pills'">
                                        {{docInfo.document_category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}}
                                    </span>
                                </div>
                            </div>

                            <div class="info-item" v-if="docInfo.notes">
                                <label class="info-label">Document Notes</label>
                                <div class="info-value">
                                    <p>
                                        {{ docInfo.notes }}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div class="tab-section" v-show="activeTab == 'recipient'">
                            <div class="section-header mb-4">
                                <h4 class="section-title">Recipient(s)</h4>
                                <span class="recipient-count">
                                    <svg data-v-77d5984f="" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" class="persona-icon text-subtlest dark:text-dark-subtlest" viewBox="0 0 16 16">
                                        <path fill="currentColor" fill-rule="evenodd"
                                            d="M3.233 9.384a.5.5 0 0 1-.316.632l-.048.016a.78.78 0 0 0-.536.743v.073a.83.83 0 0 0 .193.532.5.5 0 1 1-.768.64 1.83 1.83 0 0 1-.425-1.172v-.073c0-.768.492-1.45 1.22-1.692l.047-.016a.5.5 0 0 1 .633.317M1.95 5.534a2.35 2.35 0 0 1 2.35-2.35.5.5 0 0 1 0 1 1.35 1.35 0 0 0 0 2.7.5.5 0 0 1 0 1 2.35 2.35 0 0 1-2.35-2.35M3.7 10.05a3.95 3.95 0 0 1 3-1.384h2.6c1.155 0 2.251.505 3.001 1.384.344.402.533.914.533 1.443v.173A2.333 2.333 0 0 1 10.5 14h-5a2.333 2.333 0 0 1-2.333-2.333v-.173c0-.529.189-1.04.532-1.443m3-.384c-.862 0-1.68.377-2.24 1.033a1.22 1.22 0 0 0-.293.794v.173c0 .736.597 1.333 1.333 1.333h5c.737 0 1.334-.597 1.334-1.333v-.173c0-.291-.104-.573-.293-.794A2.95 2.95 0 0 0 9.3 9.667zM5.057 4.944a2.944 2.944 0 1 1 5.889 0 2.944 2.944 0 0 1-5.89 0M8 3a1.944 1.944 0 1 0 0 3.889A1.944 1.944 0 0 0 8 3m3.2.683a.5.5 0 0 1 .5-.5 2.35 2.35 0 0 1 0 4.7.5.5 0 1 1 0-1 1.35 1.35 0 1 0 0-2.7.5.5 0 0 1-.5-.5m1.568 5.7a.5.5 0 0 1 .632-.316l.047.016c.729.243 1.22.924 1.22 1.692v.073c0 .428-.15.843-.424 1.172a.5.5 0 0 1-.768-.64.83.83 0 0 0 .192-.532v-.073a.78.78 0 0 0-.536-.743l-.047-.016a.5.5 0 0 1-.316-.632"
                                            clip-rule="evenodd"></path>
                                    </svg>
                                    {{ docInfo.approvers_count + ' Recipient(s)' }}
                                </span>
                            </div>

                            <div class="recipient mb-4" v-for="(approver, i) in docInfo.approvers" :key="i">
                                <div class="recipient-detail">
                                    <vs-avatar size="40" circle color="#000000" :key="approver.signer_user_profile.profile_picture || approver.id">
                                        <img v-if="approver.signer_user_profile.profile_picture" :src="approver.signer_user_profile.profile_picture" :key="approver.signer_user_profile.profile_picture" style="width: 4em; height: 4em" />
                                        <template #text v-if="!approver.signer_user_profile.profile_picture">
                                            {{ approver.signer_name }}
                                        </template>
                                    </vs-avatar>
                                    <div class="recipient-name">
                                        <h4>{{ approver.signer_name }}</h4>
                                        <small>{{ approver.signer_email }}</small>
                                    </div>
                                </div>
                                <div class="recipient-role">
                                    <span class="role-pills">
                                        <svg v-if="approver.is_viewer_only" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class="text-subtle dark:text-dark-subtle" viewBox="0 0 24 24">
                                            <path
                                                d="M9 4.45962C9.91153 4.16968 10.9104 4 12 4C16.1819 4 19.028 6.49956 20.7251 8.70433C21.575 9.80853 22 10.3606 22 12C22 13.6394 21.575 14.1915 20.7251 15.2957C19.028 17.5004 16.1819 20 12 20C7.81811 20 4.97196 17.5004 3.27489 15.2957C2.42496 14.1915 2 13.6394 2 12C2 10.3606 2.42496 9.80853 3.27489 8.70433C3.75612 8.07914 4.32973 7.43025 5 6.82137"
                                                stroke="#6c757d" stroke-width="1.5" stroke-linecap="round"></path>
                                            <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="#6c757d" stroke-width="1.5"></path>
                                        </svg>
                                        <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#6c757d" class="text-subtle dark:text-dark-subtle" viewBox="0 0 24 24">
                                            <path
                                                d="M16.4798956,21.0019578 L16.75,21 C17.9702352,21 18.6112441,21.5058032 19.4020627,22.7041662 L19.7958278,23.3124409 C20.1028266,23.766938 20.2944374,23.9573247 20.535784,24.0567929 C20.9684873,24.2351266 21.3271008,24.1474446 22.6440782,23.5133213 L23.0473273,23.3170319 C23.8709982,22.9126711 24.4330286,22.6811606 25.0680983,22.5223931 C25.4699445,22.4219316 25.8771453,22.6662521 25.9776069,23.0680983 C26.0780684,23.4699445 25.8337479,23.8771453 25.4319017,23.9776069 C25.0371606,24.0762922 24.6589465,24.2178819 24.1641364,24.4458997 L23.0054899,25.0032673 C21.4376302,25.7436944 20.9059009,25.8317321 19.964216,25.4436275 C19.3391237,25.1860028 18.9836765,24.813298 18.4635639,24.0180227 L18.2688903,23.7140849 C17.7071112,22.8288731 17.4057794,22.5384538 16.8688444,22.5036655 L16.75,22.5 C16.2017306,22.5 16.0933104,22.5684572 14.009281,24.1150241 C12.2670395,25.4079488 10.9383359,26.0254984 9.24864243,26.0254984 C7.18872869,26.0254984 5.24773367,25.647067 3.43145875,24.8905363 L6.31377803,24.2241784 C7.25769404,24.4250762 8.23567143,24.5254984 9.24864243,24.5254984 C10.5393035,24.5254984 11.609129,24.0282691 13.1153796,22.9104743 L14.275444,22.0545488 C15.5468065,21.1304903 15.8296113,21.016032 16.4798956,21.0019578 L16.4798956,21.0019578 Z M22.7770988,3.22208979 C24.4507223,4.8957133 24.4507566,7.60916079 22.7771889,9.28281324 L21.741655,10.3184475 C22.8936263,11.7199657 22.8521526,13.2053774 21.7811031,14.279556 L18.7800727,17.2805874 L18.7800727,17.2805874 C18.4870374,17.5733384 18.0121637,17.573108 17.7194126,17.2800727 C17.4266616,16.9870374 17.426892,16.5121637 17.7199273,16.2194126 L20.7188969,13.220444 C21.2039571,12.7339668 21.2600021,12.1299983 20.678941,11.3818945 L10.0845437,21.9761011 C9.78635459,22.2743053 9.41036117,22.482705 8.99944703,22.5775313 L2.91864463,23.9807934 C2.37859061,24.1054212 1.89457875,23.6214094 2.0192066,23.0813554 L3.42247794,17.0005129 C3.51729557,16.5896365 3.72566589,16.2136736 4.0238276,15.9154968 L16.7165019,3.22217992 C18.3900415,1.54855555 21.1034349,1.54851059 22.7770988,3.22208979 Z M17.7771889,4.28281324 L5.08451462,16.9761302 C4.98512738,17.0755224 4.91567061,17.2008434 4.88406473,17.3378022 L3.7506248,22.2493752 L8.66215777,21.1159445 C8.79912915,21.0843357 8.92446029,21.0148692 9.02385665,20.9154678 L21.7165019,8.22217992 C22.8043063,7.13432049 22.8042862,5.37060478 21.7164588,4.2827701 C20.6285914,3.19496507 18.8649506,3.19499653 17.7771889,4.28281324 Z">
                                            </path>
                                        </svg>
                                        {{ approver.is_viewer_only ? 'View Only' : 'Signer' }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from "vuex";
import pdf from "vue-pdf";

export default {
    name: "document-id",
    components: {
        pdf
    },
    computed: {
        ...mapState('document', ['documentInfo']),
        documentId() {
            return this.$route.params.id;
        },
        userData() {
            return this.$auth.$state.user;
        }
    },
    data() {
        return {
            activeTab: 'detail',
            showDocInfo: false,
            docInfo: null,
            pdf: {
                src: null,
                numPages: undefined,
            },

            dialogHistoryActive: false,
            createViewHistory: true,
        };
    },
    mounted() {
        this.showAlert()
        this.getDocumentInfo()
        this.$nextTick(() => {
            this.updateTabIndicator();
        });
    },
    methods: {
        gotoPage(target) {
            this.$router.push(target);
        },
        showAlert() {
            if (this.$route.params.status === 200) {
                this.$vs.notification({
                    color: 'success',
                    position: 'bottom-right',
                    duration: 5000,
                    progress: 'auto',
                    title: "🥳 Yeay...",
                    text: this.$route.params.message
                });
                this.createViewHistory = false;
            }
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
            await this.$store.dispatch("document/getDocumentInfo", { id: this.documentId, view_history: this.createViewHistory })
            this.docInfo = this.documentInfo;
            await this.setPdfSource(this.documentInfo.document_url);
            this.showDocInfo = true;

            setTimeout(() => {
                loading.close();
            }, 1500);
        },
        async setPdfSource(url) {
            try {
                const response = await this.$axios.get(url, {
                    responseType: 'blob',
                });

                const blob = response.data;
                const fileUrl = URL.createObjectURL(blob);
                this.pdf.src = pdf.createLoadingTask(fileUrl);

                this.pdf.src.promise.then(pdf => {
                    this.pdf.numPages = pdf.numPages;
                });
            } catch (error) {
                console.error("Failed to load PDF", error);
                this.$vs.notification({
                    title: "Error",
                    text: "Failed to load PDF.",
                    color: "danger"
                });
            }
        },
        formatDate(date) {
            if (!date) return null;
            return new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    },
    watch: {
    }
};
</script>

<style scoped>
.container {
    min-height: calc(100vh - 60px);
    background: #f2f2f2;
}

.sticky-top {
    position: sticky;
    top: 0;
    z-index: 100;
}

.header-title {
    background-color: #ffffff;
    border-bottom: 1px solid #e0e0e0;
}

.document-detail {
    display: flex;
    height: calc(100vh - 100px);
    overflow: hidden;
}

.pdf-container {
    flex: 0 0 70%;
    max-width: 70%;
    overflow-y: auto;
    padding: 1.5rem 6rem 4rem 6rem;
}

.pdf-wrapper {
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.pdf-content {
    width: 100%;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    background: #fff;
    margin-bottom: 24px;
}

/* Sidebar that stays visible */
.document-info {
    flex: 0 0 30%;
    max-width: 30%;
    background-color: #ffffff;
    height: 100%;
    /* overflow: hidden; */
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.info-header {
    margin-bottom: 0;
}

.info-title {
    font-size: 18px;
    font-weight: 600;
    color: #111827;
    margin: 0;
}

.audit-trail-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #6b7280;
    font-size: 14px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 4px;
    transition: background-color 0.2s;
}

.audit-trail-btn:hover {
    background-color: #f3f4f6;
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

.history-tab {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #6b7280;
    background-color: #f3f4f6;
    font-size: 14px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 8px;
    transition: background-color 0.2s;
}

.history-tab:hover {
    background-color: #ededed;
}

.tab-section {
    margin-bottom: 32px;
    overflow-y: auto !important;
    max-height: calc(76vh - 70px);
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.section-title {
    font-size: 16px;
    font-weight: 600;
    color: #111827;
}

.recipient-count {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    color: #8d8d8d;
}

.info-item {
    margin-bottom: 20px;
}

.info-label {
    display: block;
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 6px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.info-value {
    color: #111827;
    font-weight: 500;
}

.owner-info {
    display: flex;
    align-items: center;
    gap: 10px;
}

.avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: #079FB7;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 12px;
    font-weight: 600;
}

.owner-name {
    color: #111827;
    font-weight: 500;
}

.doc-category {
    display: inline-block;
    border: none;
    border-radius: 8px;
    padding: 4px 12px;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.5;
}

.document-pills {
    background-color: #e6f9f0;
    color: #1a7f37;
}

.official_memo-pills {
    background-color: #e6f0fa;
    color: #1a4f7f;
}

.assignment_letter-pills {
    background-color: #fff7e6;
    color: #b77f1a;
}

.invitation-pills {
    background-color: #f9e6f6;
    color: #7f1a6a;
}

.others-pills {
    background-color: #f4f4f4;
    color: #6c757d;
}

.recipient {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.recipient-detail {
    display: flex;
    gap: 14px;
    align-items: center;
}

.recipient-name {
    display: flex;
    flex-direction: column;
}

.role-pills {
    display: flex;
    gap: 8px;
    align-items: center;
    border: none;
    border-radius: 8px;
    padding: 4px 12px;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.5;
    background-color: #f4f4f4;
    color: #6c757d;
}
</style>