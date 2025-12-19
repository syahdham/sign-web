<template>
    <div>
        <Sidebar />
        <div class="document-container">
            <DocumentFilter ref="documentFilter" @filter-changed="documentFilterChanged" class="sticky-filter" />
            <div v-if="listDocument && listDocument.length > 0" class="mt-3">
                <div class="table-container--scrollable">
                    <table class="onega-table scrollable">
                        <thead class="sticky-header">
                            <tr>
                                <th class="th-checkbox">
                                    <vs-checkbox :indeterminate="documentSelected.length == listDocument.length" v-model="documentCheckAll" @change="documentSelected = $vs.checkAll(documentSelected, listDocument)" />
                                </th>
                                <th class="text-left" :width="activeTab === 'action_required' ? '65%' : '45%'">Document Name</th>
                                <th class="text-left" width="20%" v-if="activeTab !== 'action_required'">Status</th>
                                <th class="text-left">Category</th>
                                <th class="text-left">Recipient</th>
                                <th class="text-left">Uploaded at</th>
                                <th class="text-left"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr :key="i" v-for="(doc, i) in listDocument" :data="doc" :class="{ 'onega-selected-row': documentSelected.includes(doc) }">
                                <td>
                                    <vs-checkbox :val="doc" v-model="documentSelected" @change="setSelectedRow" />
                                </td>
                                <td>
                                    <span class="fw-500" :class="{ 'hoverable': showDocument(doc.conditions) }" @click="showDocument(doc.conditions) && gotoPage('/document/' + doc.id)">
                                        {{ doc.title }}
                                    </span>
                                    <p class="muted-label mt-1">{{ (doc.sender.name).toUpperCase() }}</p>
                                </td>
                                <td v-if="activeTab !== 'action_required'">
                                    <span class="fw-500">
                                        {{ doc.status_text }}
                                    </span>
                                </td>
                                <td>
                                    <span class="doc-category" :class="doc.document_category + '-pills'">
                                        {{doc.document_category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}}
                                    </span>
                                </td>
                                <td>
                                    <div style="display: flex; align-items: center; gap: 6px;">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class="text-subtle dark:text-dark-subtle" viewBox="0 0 20 20">
                                            <path fill="currentColor" fill-rule="evenodd"
                                                d="M3.687 11.206a.625.625 0 0 1 .395 1.186l-.055.018-.198-.593.198.593a.87.87 0 0 0-.596.828v.085c0 .217.076.427.215.594a.625.625 0 1 1-.96.8 2.18 2.18 0 0 1-.505-1.394v-.085c0-.914.584-1.725 1.45-2.014zM2.9 7.122A2.783 2.783 0 0 1 5.683 4.34a.625.625 0 0 1 0 1.25 1.533 1.533 0 0 0 0 3.067.625.625 0 1 1 0 1.25A2.783 2.783 0 0 1 2.9 7.122m2.05 5.244a4.65 4.65 0 0 1 3.534-1.63h3.032c1.36 0 2.651.596 3.534 1.63.407.477.63 1.083.63 1.71v.202a2.764 2.764 0 0 1-2.763 2.764H7.084a2.764 2.764 0 0 1-2.764-2.764v-.202c0-.627.223-1.233.63-1.71m3.534-.38c-.994 0-1.937.435-2.583 1.191-.214.25-.331.57-.331.9v.2c0 .837.677 1.515 1.513 1.515h5.834c.836 0 1.514-.678 1.514-1.514v-.202c0-.33-.118-.648-.332-.899a3.4 3.4 0 0 0-2.583-1.19zm-1.96-5.55a3.477 3.477 0 1 1 6.953 0 3.477 3.477 0 0 1-6.954 0M10 4.207a2.227 2.227 0 1 0 0 4.454 2.227 2.227 0 0 0 0-4.454m3.692.756c0-.345.28-.625.625-.625a2.783 2.783 0 0 1 0 5.567.625.625 0 1 1 0-1.25 1.533 1.533 0 0 0 0-3.067.625.625 0 0 1-.625-.625m1.83 6.637a.625.625 0 0 1 .791-.395l.056.018-.195.584.195-.584a2.12 2.12 0 0 1 1.45 2.014v.085c0 .51-.178 1.003-.504 1.394a.625.625 0 0 1-.96-.8.93.93 0 0 0 .215-.594v-.085a.87.87 0 0 0-.597-.828l-.055-.018a.625.625 0 0 1-.395-.791"
                                                clip-rule="evenodd"></path>
                                        </svg>
                                        {{ doc.approvers_count }}
                                    </div>
                                </td>
                                <td>
                                    <span class="fw-500">{{ formatDateWithTimeZone(doc.created_at)[0] }}</span>
                                    <p class="muted-label">{{ formatDateWithTimeZone(doc.created_at)[1] }}</p>
                                </td>
                                <td>
                                    <DocumentActionDropdown :document="doc" :is-open="dropdownOpenIndex === i" @toggle="dropdownActionClicked(i)" @action="handleDocumentAction" />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="pagination-bar--sticky">
                    <div class="pagination-bar">
                        <div class="pagination-bar--rows">
                            <span style="font-size: 12px;">Show Rows: </span>
                            <vs-select color="#079FB7" placeholder="Show rows" v-model="listDocumentPageSize" class="pagination-selector">
                                <vs-option label="10" value="10">10</vs-option>
                                <vs-option label="15" value="15">15</vs-option>
                                <vs-option label="25" value="25">25</vs-option>
                            </vs-select>
                        </div>
                        <vs-pagination v-model="listDocumentPage" color="#079FB7" :length="pagination.last_page" />
                    </div>
                </div>
            </div>
            <div v-else class="w-100 text-center no-document">
                <img src="~/assets/images/no-document.png" alt="No Document" class="no-document-img mb-5" />
                <h2 class="mb-3">There is no document yet</h2>
                <p class="text-muted">Your documents will be shown here.</p>
            </div>
        </div>

        <DocumentHistoryDialog v-if="documentData" :active="dialogHistoryActive" :document="documentData" @update:active="dialogHistoryActive = !dialogHistoryActive" />
        <DocumentDownloadDialog v-if="documentData" :active="dialogDownloadActive" :document="documentData" @update:active="dialogDownloadActive = !dialogDownloadActive" />
    </div>
</template>

<script>
import { mapState } from "vuex";
import Sidebar from "../../components/Document/DocumentSidebar.vue";
import DocumentFilter from "../../components/Document/DocumentFilter.vue";
import DocumentActionDropdown from "../../components/Document/DocumentActionDropdown.vue";
import DocumentDownloadDialog from "../../components/Document/DocumentDownloadDialog.vue";

export default {
    components: {
        Sidebar,
        DocumentFilter,
        DocumentActionDropdown,
        DocumentDownloadDialog
    },
    computed: {
        ...mapState("document", ["activeTab", "listDocument", "pagination"]),
    },
    data() {
        return {
            filters: null,
            documentCheckAll: false,
            documentSelected: [],
            dropdownOpenIndex: null,
            listDocumentPage: 1,
            listDocumentPageSize: 10,
            documentData: null,
            dialogHistoryActive: false,
            dialogDownloadActive: false,
        };
    },
    mounted() {
        this.showAlert();
        document.addEventListener('click', this.handleClickOutside);
    },
    beforeDestroy() {
        document.removeEventListener('click', this.handleClickOutside);
    },
    methods: {
        gotoPage(target) {
            this.$router.push(target);
        },
        dropdownActionClicked(i) {
            this.dropdownOpenIndex = i;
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
            }
        },
        documentFilterChanged(filters) {
            this.filters = filters;
            this.getDocumentList();
        },
        async getDocumentList() {
            const loading = this.$vs.loading({ text: "Fetching documents...", color: "#079FB7" });

            let params = {
                page: this.listDocumentPage,
                per_page: this.listDocumentPageSize,
                type: this.activeTab,
                filter: this.filters
            };

            await this.$store.dispatch("document/getDocumentList", params)
                .then(resp => {
                    console.log(resp);
                })
                .catch(err => {
                    console.error(err);
                })
                .finally(() => {
                    loading.close();
                });
        },
        formatDateWithTimeZone(isoString) {
            const date = new Date(isoString);

            // Create options for date and time in GMT+7 (e.g. Asia/Jakarta)
            const optionsDate = {
                year: "numeric",
                month: "short",
                day: "2-digit",
                timeZone: "Asia/Jakarta",
            };

            const optionsTime = {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
                timeZone: "Asia/Jakarta",
            };

            const formattedDate = date.toLocaleDateString("en-US", optionsDate);
            const formattedTime = date.toLocaleTimeString("en-US", optionsTime);

            return [`${formattedDate}`, `${formattedTime} (GMT+7)`];
        },
        handleClickOutside(event) {
            if (this.dropdownOpenIndex !== null) {
                const dropdowns = document.querySelectorAll('.con-vs-dropdown--menu');
                let clickedInside = false;
                dropdowns.forEach((dropdown, idx) => {
                    if (dropdown.contains(event.target)) {
                        clickedInside = true;
                    }
                });

                const buttons = document.querySelectorAll('.vs-con-dropdown');
                buttons.forEach(btn => {
                    if (btn.contains(event.target)) {
                        clickedInside = true;
                    }
                });
                if (!clickedInside) {
                    this.dropdownOpenIndex = null;
                }
            }
        },
        handleDocumentAction({ action, document }) {
            switch (action) {
                case 'sign':
                    this.gotoPage(`/document/${document.id}`);
                    break;
                case 'history':
                    this.documentData = document;
                    this.dialogHistoryActive = true;
                    break;
                case 'archive':
                    this.archiveDocument(document.id);
                    break;
                case 'download':
                    this.documentData = document;
                    this.dialogDownloadActive = true;
                    break;
                default:
                    console.log("Unhandled action:", action, document);
                    break;
            }
        },
        showDocument(conditions) {
            return Object.values(conditions).some(Boolean);
        },
        async archiveDocument(id) {
            const loading = this.$vs.loading({ text: "Archiving Document...", color: "#079FB7" });
            await this.$store.dispatch("document/archiveDocument", { id })
                .then(() => {
                    this.getDocumentList()
                    this.$vs.notification({
                        color: 'success',
                        position: 'bottom-right',
                        duration: 5000,
                        progress: 'auto',
                        title: "🥳 Yeay...",
                        text: "The document has been archived."
                    });
                })
                .catch((err) => {
                    loading.close();
                    let errorMessage = "Something went wrong when we're trying to archive this document...";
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
                })
                .finally(() => {
                    loading.close();
                });
        },
        setSelectedRow(event) {

        }
    },
    watch: {
        listDocumentPage() {
            this.getDocumentList();
        },
        listDocumentPageSize() {
            this.listDocumentPage = 1;
            this.getDocumentList();
        }
    }
};
</script>

<style scoped>
/* .sticky-filter {
    position: sticky;
    top: 66px;
    background: #fcfdff;
    padding: 15px 0px;
    z-index: 300;
} */

.w-100 {
    width: 100%;
}

.text-center {
    text-align: center;
}

.no-document-img {
    width: 240px;
    height: auto;
    border: 1px solid #e0e0e0;
    border-radius: 50%;
}

.no-document {
    height: calc(100vh - 300px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.text-muted {
    color: #6c757d;
}

.document-container {
    margin-left: 285px;
    padding-top: 35px;
    padding-left: 1.5rem;
    padding-right: 1.5rem;
}

.muted-label {
    font-size: 12px;
    color: #A0ABB9;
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

.pagination-bar--sticky {
    position: fixed;
    left: 285px;
    right: 0;
    bottom: 0;
    z-index: 500;
    background: #fcfdff;
    height: 81px;
    padding: 0px 1.5rem;
}

.pagination-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 24px;
}

.pagination-bar--rows {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 450px;
}

.hoverable {
    cursor: pointer;
}
</style>
