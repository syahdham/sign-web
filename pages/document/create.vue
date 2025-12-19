<template>
    <div>
        <div class="container" v-show="!showSignPosition">
            <vs-row type="flex" align="center" class="header-title py-2 mb-3">
                <vs-col class="align-center" type="flex" justify="flex-start" align="center" w="12">
                    <vs-button @click="gotoPage('/document')" circle transparent style="padding: 4px 0; margin-right: 15px">
                        <img src="~/assets/icons/back.svg" class="button-circle-icon" />
                    </vs-button>
                    <h3>Upload a Document and Sign</h3>
                </vs-col>
            </vs-row>

            <div class="upload-container">
                <div style="width: 60%;">
                    <section id="upload-section">
                        <vs-row type="flex" class="mb-3">
                            <vs-col w="12">
                                <h4 class="mb-2">Upload Document</h4>
                            </vs-col>
                        </vs-row>
                        <vs-row type="flex" v-if="!params.pdf_file">
                            <vs-col w="12" class="">
                                <div class="file-container file-upload mr-auto" @click="$refs.pdfFile.click()">
                                    <span>Upload your document here</span>
                                </div>
                                <fieldset style="display: none">
                                    <input type="file" @change="selectedDocument" @click="resetImageUploader()" ref="pdfFile" accept="application/pdf" />
                                </fieldset>
                            </vs-col>
                        </vs-row>
                        <vs-row type="flex" v-else>
                            <vs-col justify="center" type="flex" w="12" class="pdf-overview">
                                <pdf :src="params.pdf_file" style="max-width: 50%;"></pdf>
                                <button class="vs-dialog__close pdf-display" @click="removeDocument" title="Hapus PDF" style="background: #ffffff; z-index: unset; top: 0.5em; right: 0.5em">
                                    <i class="vs-icon-close vs-icon-hover-x"></i>
                                </button>
                            </vs-col>
                        </vs-row>
                    </section>
                    <section id="info-section" class="pt-2 mt-2">
                        <vs-row type="flex" class="mb-3">
                            <vs-col w="12">
                                <h4 class="mb-2">Document Info</h4>
                            </vs-col>
                        </vs-row>
                        <vs-row type="flex" justify="space-between">
                            <vs-col type="flex" class="select-approvers mb-2" style="flex-direction: column; align-items: stretch; width: 60%;">
                                <div class="search-box w-100">
                                    <input type="text" placeholder="Document name" class="search-input" style="padding-left: 12px !important;" v-model="params.title" />
                                </div>
                            </vs-col>
                            <vs-col type="flex" class="select-approvers mb-2 px-2" style="flex-direction: column; align-items: stretch; width: 20%">
                                <vs-select v-model="params.category" block placeholder="Category" color="#079FB7">
                                    <vs-option label="Document" value="document"><b>Document</b></vs-option>
                                    <vs-option label="Official Memo" value="official_memo"><b>Official Memo</b></vs-option>
                                    <vs-option label="Assignment Letter" value="assignment_letter"><b>Assignment Letter</b></vs-option>
                                    <vs-option label="Invitation" value="invitation"><b>Invitation</b></vs-option>
                                    <vs-option label="Others" value="others"><b>Others</b></vs-option>
                                </vs-select>
                            </vs-col>
                            <vs-col type="flex" class="select-approvers" style="flex-direction: column; align-items: stretch; width: 20%;">
                                <vs-select v-model="params.urgency" block placeholder="Urgency" color="#079FB7">
                                    <vs-option label="Normal" value="normal"><b>Normal</b></vs-option>
                                    <vs-option label="Urgent" value="urgent"><b>Urgent</b></vs-option>
                                </vs-select>
                            </vs-col>
                        </vs-row>
                    </section>
                    <section id="recipient-section" class="pt-2 mt-2">
                        <vs-row type="flex" class="mb-3">
                            <vs-col w="12">
                                <h4 class="mb-2">Recipient Details</h4>
                            </vs-col>
                        </vs-row>
                        <vs-row type="flex">
                            <vs-col type="flex" class="select-approvers" v-click-outside="() => (isOpen = false)" style="flex-direction: column; align-items: stretch;">
                                <div class="search-box w-100">
                                    <span class="search-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" class="text-muted dark:text-dark-muted" viewBox="0 0 16 16">
                                            <path fill="currentColor" fill-rule="evenodd" d="M2 7.03a5.03 5.03 0 1 1 8.922 3.185l2.932 2.932a.5.5 0 1 1-.708.707l-2.931-2.932A5.03 5.03 0 0 1 2 7.03M7.03 3a4.03 4.03 0 1 0 0 8.06 4.03 4.03 0 0 0 0-8.06"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </span>
                                    <input type="text" placeholder="Search user" class="search-input" v-model="search" @input="debouncedOnChange" @focusin="debouncedOnChange" @keydown.esc="isOpen = false" @keydown.tab="isOpen = false" />
                                </div>

                                <div class="signer-list" v-show="isOpen">
                                    <div class="vs-card-wrapper type-3 p-3">
                                        <div class="vs-card-scroll">
                                            <vs-card v-for="(assignment, i) in assignments" :key="i" type="3" class="signer-option-card mx-3" @click.prevent="selectedAssignment(assignment)">
                                                <template #title>
                                                    <h3>{{ assignment.name }}</h3>
                                                </template>
                                                <template #img>
                                                    <vs-avatar size="40" circle color="#000000" :key="assignment.user_profile.profile_picture || assignment.id">
                                                        <img v-if="assignment.user_profile.profile_picture" :src="assignment.user_profile.profile_picture" :key="assignment.user_profile.profile_picture" style="width: 4em; height: 4em" />
                                                        <template #text v-if="!assignment.user_profile.profile_picture">
                                                            {{ assignment.name }}
                                                        </template>
                                                    </vs-avatar>
                                                </template>
                                                <template #text>
                                                    <p>{{ assignment.email }}</p>
                                                </template>
                                            </vs-card>
                                        </div>
                                    </div>
                                </div>
                            </vs-col>
                        </vs-row>
                    </section>
                    <section id="signer-orders" v-if="params.approvers.length > 0">
                        <draggable class="list-group mt-2" tag="ul" v-model="params.approvers" v-bind="dragOptions" @start="isDragging = true" @end="isDragging = false">
                            <transition-group type="transition" name="flip-list">
                                <li class="list-group-item" v-for="(item, index) in params.approvers" :key="index">
                                    <div class="flex" style="align-items: center;">
                                        <div class="left-content" v-if="params.approvers.length > 1">
                                            <img src="~/assets/icons/menu.svg" class="filter-doc-icons my-auto" />
                                        </div>
                                        <div class="left-content" style="width: 5em; display: flex; align-items: center; justify-content: center;">
                                            <vs-avatar size="40" class="list-approvers" circle color="#000000" style="margin-top: 4px; margin-bottom: 4px;" :key="item.user_profile.profile_picture || item.id">
                                                <img v-if="item.user_profile.profile_picture" :src="item.user_profile.profile_picture" :key="item.user_profile.profile_picture" style="width: 3em; height: 3em" />
                                                <template #text v-if="!item.user_profile.profile_picture">
                                                    {{ item.name }}
                                                </template>
                                            </vs-avatar>
                                        </div>
                                        <div class="right-content">
                                            <h3 class="mb-1">{{ item.name }}</h3>
                                            <span>{{ item.email }}</span>
                                            <span style="display: flex; align-items: center; gap: 4px;" class="mt-1">
                                                <i v-if="item.is_viewer_only" style="color: #bdbdbd; font-size: 14px; display: flex; align-items: center;">
                                                    <svg xmlns="http://www.w3.org/2000/svg" :width="14" :height="14" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="display: inline-block; vertical-align: middle;">
                                                        <path
                                                            d="M22 12a10.68 10.68 0 0 0-10-6.67A10.68 10.68 0 0 0 2 12a10.68 10.68 0 0 0 10 6.66A10.68 10.68 0 0 0 22 12m-10 4.77A8.82 8.82 0 0 1 4.09 12 8.82 8.82 0 0 1 12 7.23 8.82 8.82 0 0 1 19.91 12 8.82 8.82 0 0 1 12 16.77m0-6.87A2.1 2.1 0 1 1 9.9 12 2.1 2.1 0 0 1 12 9.9m0-.9a3 3 0 1 0 3 3 3 3 0 0 0-3-3">
                                                        </path>
                                                    </svg>
                                                    Viewer Only
                                                </i>
                                                <i v-else style="color: #bdbdbd; font-size: 14px; display: flex; align-items: center;">
                                                    <svg xmlns="http://www.w3.org/2000/svg" :width="14" :height="14" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="display: inline-block; vertical-align: middle;">
                                                        <path
                                                            d="M22 21v1H3v-1zM20.7 4.72a3 3 0 0 1-.58 3.4L8.66 19.59 3 21l1.41-5.66L15.88 3.88A3 3 0 0 1 18 3a3 3 0 0 1 1.28.3L20.59 2 22 3.41zM10.46 15.1 8.9 13.54l-2.77 2.77-.52 2.08 2.08-.52zM19.1 6a1.1 1.1 0 0 0-1.88-.78L9.54 12.9l1.56 1.56 7.68-7.68A1.1 1.1 0 0 0 19.1 6">
                                                        </path>
                                                    </svg>
                                                    Signer
                                                </i>
                                            </span>
                                        </div>
                                        <div class="right-content">
                                            <button class="vs-dialog__close" @click="removeFromApprovers(item)" style="background: #ffffff; z-index: unset">
                                                <i class="vs-icon-close vs-icon-hover-x"></i>
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            </transition-group>
                        </draggable>
                    </section>
                    <section id="notes-section" class="pt-2 mt-2">
                        <vs-row type="flex" class="mb-3">
                            <vs-col w="12">
                                <h4 class="mb-2">Notes</h4>
                            </vs-col>
                        </vs-row>
                        <vs-row type="flex">
                            <vs-col type="flex" class="select-approvers" v-click-outside="() => (isOpen = false)" style="flex-direction: column; align-items: stretch;">
                                <textarea autocomplete="off" class="p-3" v-model="params.notes" rows="10" placeholder="Notes"></textarea>
                            </vs-col>
                        </vs-row>
                    </section>

                    <button class="send-btn mt-3" @click="submitAction" :disabled="!isValidDocument">
                        Send
                    </button>
                </div>
            </div>
        </div>

        <section id="add-sign-position" v-show="showSignPosition">
            <div v-if="showSignPosition">
                <sign-position @close="closeBottomSheet"></sign-position>
            </div>
        </section>

        <div id="dialog-wrapper">
            <vs-dialog width="50%" not-center prevent-close not-close v-model="isAssigned">
                <template #header>
                    <h3 class="mt-3">{{ assigned.name }}</h3>
                </template>

                <div class="con-content">
                    <vs-card type="3" class="signer-option-card mx-3">
                        <template #img>
                            <div class="ml-2">
                                <vs-avatar size="40" circle color="#000000" style="margin-top: 4px">
                                    <img :src="assigned.user_profile.profile_picture" style="width: 4em; height: 4em" v-if="assigned.user_profile.profile_picture" />
                                    <template #text v-if="!assigned.user_profile.profile_picture">
                                        {{ assigned.name }}
                                    </template>
                                </vs-avatar>
                            </div>
                        </template>
                        <template #title>
                            <h3>{{ assigned.name }}</h3>
                        </template>
                        <template #text>
                            <p>{{ assigned.email }}</p>
                        </template>
                    </vs-card>

                    <vs-col class="p-3 pt-4" type="flex" justify="space-between">
                        <p>Is Viewer Only</p>
                        <vs-switch class="multi-sign-input" v-model="assigned.is_viewer_only" />
                    </vs-col>

                    <template v-if="!assigned.is_viewer_only">
                        <vs-col class="p-3 pt-4" type="flex" justify="space-between">
                            <p>Show signature</p>
                            <vs-switch class="multi-sign-input" v-model="assigned.show_signature" />
                        </vs-col>
                        <!-- <vs-col class="p-3 pt-4" type="flex" justify="space-between">
                            <p>Multi tanda tangan</p>
                            <vs-switch class="multi-sign-input" v-model="assigned.multiple_sign" />
                        </vs-col> -->

                        <vs-col class="p-4" type="flex" justify="space-between">
                            <vs-table>
                                <template #thead>
                                    <vs-th>Page</vs-th>
                                    <vs-th>Signature Coordinate</vs-th>
                                    <vs-th></vs-th>
                                </template>

                                <template #tbody>
                                    <vs-tr :key="index" v-for="(item, index) in assigned.description" :data="item">
                                        <vs-td>{{ item.page }}</vs-td>
                                        <vs-td>{{ item.x_axis }} , {{ item.y_axis }}</vs-td>
                                        <vs-td>
                                            <vs-button class="p-0 btn-responsive" danger border title="Hapus" @click="deleteSignPosition(index)">
                                                <i class="fa fa-trash"></i>
                                            </vs-button>
                                        </vs-td>
                                    </vs-tr>
                                </template>
                            </vs-table>
                        </vs-col>

                        <vs-col class="p-4" type="flex" justify="space-between">
                            <vs-button color="warning" @click="addSignPosition">Signature Position</vs-button>
                        </vs-col>
                    </template>
                </div>

                <template #footer>
                    <div class="con-footer mb-3">
                        <vs-button size="small" @click="setAssignment" color="#079FB7" :disabled="assigned.role === ''">
                            Add
                        </vs-button>
                        <vs-button size="small" @click="cancelAssignment" dark>
                            Cancel
                        </vs-button>
                    </div>
                </template>
            </vs-dialog>
        </div>
    </div>
</template>

<script>
import _ from "lodash";
import { mapGetters, mapState } from "vuex";
import pdf from "vue-pdf";
import { storageWithExpire } from "@/others/helpers";
import draggable from "vuedraggable";

const CACHE_KEY = "create:document";
const ASSIGNMENT_KEY = "create:signature-position";

export default {
    components: {
        pdf,
        draggable
    },
    computed: {
        ...mapState('master', ['assignments']),
        ...mapState('document', ['signPosition', 'statusSubmit']),
        debouncedOnChange() {
            return _.debounce(this.fetchAssignment, 700);
        },
        dragOptions() {
            return {
                animation: 0,
                group: "description",
                disabled: false,
                ghostClass: "ghost"
            };
        },
        eligibleApprovers() {
            if (this.params.approvers.length <= 0) {
                return "Signer not selected!";
            }

            return "";
        },
        isValidDocument() {
            let params = _.pick(this.params, ["title", "pdf_file", "approvers"]);
            const filter = _.filter(params, param => param.length === 0);
            return filter.length === 0 && this.eligibleApprovers === "";
        },
    },
    created() { },
    data() {
        return {
            search: "",
            isOpen: false,
            isAssigned: false,
            isUrgent: "normal",
            assigned: {
                id: "",
                name: "",
                email: "",
                profile_picture: "",
                multiple_sign: false,
                show_signature: true,
                is_viewer_only: false,
                description: [],
                phone_number: ""
            },
            selectedDocumentFile: null,
            params: {
                title: "",
                notes: "",
                pdf_file: "",
                approvers: [],
                is_sequences: 0,
                category: "document",
                urgency: "normal",
            },
            maxFileSize: false,
            showSignPosition: false,
        };
    },
    methods: {
        gotoPage(target) {
            this.$router.push(target);
        },
        selectedDocument(e) {
            this.params.title = this.params.title || e.target.files[0].name;
            const files = e.target.files[0];
            const fileSize = files.size / 1000;
            if (fileSize > 5000) {
                this.maxFileSize = true;
            }
            let reader = new FileReader();
            reader.readAsDataURL(e.target.files[0]);

            reader.onload = () => {
                this.params.pdf_file = reader.result;
                storageWithExpire.set(ASSIGNMENT_KEY, {
                    file: this.params.pdf_file,
                    fileName: e.target.files[0].name
                });
            };
        },
        clearFile() {
            this.params.pdf_file = "";
            this.maxFileSize = false;
        },
        resetImageUploader() {
            this.$refs.pdfFile.value = "";
        },
        async fetchAssignment(params) {
            if (this.search == "") {
                return;
            }

            this.isOpen = true;
            await this.$store.dispatch("master/fetchAssignments", {
                search: this.search
            });
        },
        isExistsApprovers(assigned) {
            if (!assigned.id) {
                return (this.params.approvers.filter(approved => approved.email === assigned.email).length > 0);
            } else {
                return (this.params.approvers.filter(approved => approved.id === assigned.id).length > 0);
            }
        },
        selectedAssignment(assigned) {
            if (this.params.pdf_file == "") {
                this.$vs.notification({
                    color: 'danger',
                    position: 'top-right',
                    title: 'Oops!',
                    text: 'Please upload a document before selecting a recipient!'
                });
                return;
            }

            let selected = _.pick(assigned, [
                "id",
                "name",
                "email",
                "phone",
                "user_profile.id",
                "user_profile.employee_number",
                "user_profile.nationality",
                "user_profile.nik_ktp",
                "user_profile.birth_date",
                "user_profile.profile_picture",
            ]);
            if (this.isExistsApprovers(selected)) {
                return this.$confirm({
                    message: `${assigned.name} is already registered in the signatory list, do you still want to change it??`,
                    button: {
                        no: "No",
                        yes: "Yes"
                    },
                    callback: confirm => {
                        if (confirm) {
                            let index = _.findIndex(
                                this.params.approvers,
                                approve => approve.id === selected.id
                            );
                            this.doSelectedAssignment(this.params.approvers[index]);
                        }
                    }
                });
            }

            this.doSelectedAssignment(selected);
        },
        doSelectedAssignment(assigned) {
            this.isOpen = false;
            this.isAssigned = true;
            this.search = "";
            this.assigned = { ...this.assigned, ...assigned };
        },
        deleteSignPosition(index) {
            this.assigned.description.splice(index, 1);
        },
        addSignPosition() {
            this.openBottomSheet();
        },
        openBottomSheet() {
            this.showSignPosition = true;
            this.isAssigned = false;
        },
        closeBottomSheet() {
            this.showSignPosition = false;
            this.isAssigned = true;
        },
        setAssignment() {
            if (this.isExistsApprovers(this.assigned))
                this.removeFromApprovers(this.assigned);
            this.params.approvers.push(this.assigned);
            this.cancelAssignment();
        },
        removeFromApprovers(approved) {
            if (approved.id) {
                const approveIndex = _.findIndex(
                    this.params.approvers,
                    item => approved.id === item.id
                );
                this.params.approvers.splice(approveIndex, 1);
            } else {
                const approveIndex = _.findIndex(
                    this.params.approvers,
                    item => approved.email === item.email
                );
                this.params.approvers.splice(approveIndex, 1);
            }
        },
        cancelAssignment() {
            this.isAssigned = false;

            this.assigned = {
                id: "",
                name: "",
                email: "",
                profile_picture: "",
                multiple_sign: false,
                show_signature: true,
                is_viewer_only: false,
                description: [],
                phone_number: ""
            };
        },
        removeDocument() {
            this.params.pdf_file = "";
        },
        checkSequence() {
            if (this.params.approvers.length == 0) {
                return false;
            } else {
                return true;
            }
        },
        submitAction() {
            this.params.is_sequences = this.checkSequence() ? 1 : 0;
            this.submitDocument();
        },
        async submitDocument() {
            const loading = this.$vs.loading({
                text: "Loading...",
                color: "#079FB7"
            });
            let approvers = this.params.approvers.map((value, i) => {
                let approved = {
                    id: value.id,
                    profile_id: value.user_profile.id,
                    name: value.name,
                    email: value.email,
                    phone_number: value.phone,
                    order: i + 1,
                    is_viewer_only: value.is_viewer_only ? 1 : 0,
                    multiple_sign: value.multiple_sign ? 1 : 0,
                    show_signature: value.is_viewer_only ? 0 : value.show_signature ? 1 : 0,
                    description: value.description,
                };

                return approved;
            });

            await this.$store.dispatch("document/createDocument", {
                ...this.params,
                is_urgent: this.isUrgent == 'URGENT' ? true : false,
                approvers: approvers
            });

            if (this.statusSubmit) {
                localStorage.removeItem(CACHE_KEY);
                await this.$router.push({
                    name: "document",
                    params: {
                        status: 200,
                        message: `Document <b>${this.params.title}</b> has been sent!`
                    }
                });
            }

            loading.close();
        },
    },
    watch: {
        signPosition(newState) {
            let temp = {
                width_paper: newState.width_paper,
                height_paper: newState.height_paper,
                width: newState.width,
                height: newState.height,
                x_axis: newState.x_axis,
                y_axis: newState.y_axis,
                ratio: newState.ratio,
                ratio_y: newState.ratioY,
                page: newState.page
            };
            const current = this.assigned.description.find(
                item => item.page == newState.page
            );
            if (current) {
                current.width_paper = newState.width_paper;
                current.height_paper = newState.height_paper;
                current.width = newState.width;
                current.height = newState.height;
                current.x_axis = newState.x_axis;
                current.y_axis = newState.y_axis;
                current.ratio = newState.ratio;
                current.ratio_y = newState.ratioY;
                current.page = newState.page;
            } else {
                this.assigned.description.push(temp);
            }
        }
    }
};
</script>

<style scoped>
.container {
    min-height: calc(100vh - 60px);
    background: #f2f2f2;
}

.header-title {
    background-color: #ffffff;
    border-bottom: 1px solid #e0e0e0;
}

.button-circle-icon {
    width: 20px;
    height: 20px;
}

.upload-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 300px;
    padding-bottom: 100px;
}

.file-container {
    background: #ffffff;
    border: 2px dashed #d0d0d0;
    border-radius: 8px;
    padding: 20px;
    text-align: center;
    cursor: pointer;
    color: #888888;
}

.file-container:hover {
    background: #f9f9f9;
}

.file-upload {
    width: 100%;
    height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
}

.pdf-overview {
    background: #f4f4f4;
    border: 2px dashed #d0d0d0;
    border-radius: 8px;
    padding: 20px;
    text-align: center;
    cursor: pointer;
    color: #888888;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
}

.section-separator {
    border-top: 1px solid #e0e0e0;
}

.signer-option-card {
    cursor: pointer;
}

.con-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
}

.list-group {
    min-height: 20px;
    display: flex;
    -ms-flex-direction: column;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    flex-direction: column;
    padding-left: 0;
    margin-bottom: 0;
}

.list-group-item {
    cursor: pointer;
    position: relative;
    display: block;
    padding: 0.75rem 1.25rem;
    margin-bottom: -1px;
    background-color: #fff;
    border: 1px solid rgba(0, 0, 0, 0.125);
}

.list-group-item i {
    cursor: pointer;
}

.list-group-item:first-child {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
}

.list-group-item:last-child {
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
}

.left-content,
.right-content {
    display: flex;
    flex-flow: column;
}

.left-content {
    align-items: center;
}

.right-content {
    align-items: flex-start;
}

.filter-doc-icons {
    height: 1em;
    width: 1em;
    margin-left: auto;
}

.con-footer>>>.vs-button {
    margin: 0;
    padding: 0.3em;
    min-width: 20%;
}

.con-footer .vs-button~.vs-button {
    margin-left: 10px;
}

textarea {
    border: 1px solid #cccccc;
    border-radius: 8px;
    resize: none;
}

.send-btn {
    border: none;
    background: #079FB7;
    color: #ffffff;
    width: 100%;
    display: block;
    border-radius: 8px;
    position: relative;
    font-size: .8rem;
    padding: 14px 0px;
    transition: background 0.2s, color 0.2s;
}

.send-btn:not(:disabled):hover {
    background: #057a8a;
    color: #e0f7fa;
    cursor: pointer;
}
</style>
