<template>
    <div class="sidebar px-3 pt-15">
        <vs-button block class="m-0 onega-btn" @click="gotoPage('/document/create')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
                    <path fill="currentColor" d="M8.5 10.445a.5.5 0 1 1-1 0V3.744L5.382 5.953a.5.5 0 0 1-.722-.692l2.98-3.107a.5.5 0 0 1 .72 0l2.98 3.107a.5.5 0 0 1-.722.692L8.5 3.743z"></path>
                    <path fill="currentColor" d="M3 9.834a.5.5 0 1 0-1 0v1.833A2.333 2.333 0 0 0 4.333 14h7.334A2.333 2.333 0 0 0 14 11.667V9.834a.5.5 0 1 0-1 0v1.833c0 .736-.597 1.333-1.333 1.333H4.333A1.333 1.333 0 0 1 3 11.667z"></path>
                </svg>
                <span class="ml-2 fw-600">
                    Upload Document
                </span>
            </span>
        </vs-button>
        <div class="menu-action px-3 py-3 my-5" :class="activeTab === 'action_required' ? 'active' : ''" @click="setActiveTab('action_required')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor" focusable="false">
                    <path
                        d="m4.41 18 1-1h2.83l9.87-9.87C18.7 6.54 19 5.77 19 5s-.3-1.53-.89-2.11c-.59-.59-1.35-.88-2.12-.88s-1.54.29-2.12.88L4 12.76v2.83l-2 2V20h20v-2zm1.49-4.46 9.31-9.31c.21-.21.48-.32.78-.32s.57.11.78.32.32.48.32.78-.11.57-.32.78L7.46 15.1H5.9z">
                    </path>
                </svg>
                <span class="ml-2"> Action Required </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="activeTab === 'sent' ? 'active' : ''" @click="setActiveTab('sent')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor" focusable="false">
                    <path d="M3 3v18l19-9zm2 10h5v-2H5V6.16L17.33 12 5 17.84z"></path>
                </svg>
                <span class="ml-2"> Sent </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="activeTab === 'inbox' ? 'active' : ''" @click="setActiveTab('inbox')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor" focusable="false">
                    <path d="M20 4H4L2 14v7h20v-7zm-1.64 2 1.4 7h-4.38l-1 2H9.62l-1-2H4.24l1.4-7zM4 19v-4h3.38l1 2h7.24l1-2H20v4z"></path>
                </svg>
                <span class="ml-2"> Inbox </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="activeTab === 'completed' ? 'active' : ''" @click="setActiveTab('completed')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor" focusable="false">
                    <path
                        d="m10.42 15.76-3.41-3.41 1.34-1.34L11 13.66l5.65-5.65 1.34 1.34-6.41 6.41a.82.82 0 0 1-1.16 0M12 3.9c-4.47 0-8.1 3.63-8.1 8.1s3.63 8.1 8.1 8.1 8.1-3.63 8.1-8.1-3.63-8.1-8.1-8.1M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2">
                    </path>
                </svg>
                <span class="ml-2"> Completed </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="activeTab === 'archived' ? 'active' : ''" @click="setActiveTab('archived')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor" focusable="false">
                    <path d="m8.93 5 2 3H20v10H4V5zM10 3H2v17h20V6H12z"></path>
                </svg>
                <span class="ml-2"> Archived </span>
            </span>
        </div>
        <div class="storage-info">
            <div class="mb-2 d-flex align-items-center" style="display: flex; align-items: center;">
                <svg width="24px" height="24px" viewBox="0 0 24 24" focusable="false" fill="#6f6f6f" class="p-0">
                    <path d="M0 0h24v24H0z" fill="none"></path>
                    <path
                        d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4s1.79-4 4-4h.71C7.37 7.69 9.48 6 12 6c3.04 0 5.5 2.46 5.5 5.5v.5H19c1.66 0 3 1.34 3 3s-1.34 3-3 3z">
                    </path>
                </svg>
                <span class="text-muted ml-2">Storage</span>
            </div>
            <div class="progress" style="position: relative;">
                <div class="progress-bar" role="progressbar" :style="'width:' + storagePercentage + '%'"></div>
            </div>
            <p class="storage-info-label mt-2">
                <span v-if="storageLoading">Loading storage usage...</span>
                <span v-else>{{ formattedUsedStorage }} of {{ formattedTotalStorage }} used ({{ storagePercentage }}%)</span>
            </p>
        </div>
    </div>
</template>

<script>
import { mapState, mapActions } from "vuex";
export default {
    name: "DocumentSidebar",
    data() {
        return {
            storageLoading: false,
        };
    },
    computed: {
        ...mapState("document", ["activeTab"]),
        ...mapState("storage", ["usedStorage", "totalStorage", "storagePercentage"]),
        formattedUsedStorage() {
            return this.formatStorage(this.usedStorage);
        },
        formattedTotalStorage() {
            return this.formatStorage(this.totalStorage);
        },
    },
    mounted() {
        this.getStorageUsage();
    },
    methods: {
        ...mapActions("document", ["setActiveTab"]),
        async getStorageUsage() {
            this.storageLoading = true;
            await this.$store.dispatch("storage/getStorageUsage")
            this.storageLoading = false;
        },
        formatStorage(mb) {
            if (mb >= 1024) {
                return (mb / 1024).toFixed(2) + " GB";
            }
            return mb + " MB";
        },
        gotoPage(target) {
            this.$router.push(target);
        },
    },
    watch: {
        // activeTab() {
        //     this.getStorageUsage()
        // }
    }
};
</script>

<style scoped>
.w-100 {
    width: 100%;
}

.btn {
    display: inline-block;
    font-weight: 400;
    text-align: center;
    white-space: nowrap;
    vertical-align: middle;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    border: 1px solid transparent;
    padding: 0.375rem 0.75rem;
    font-size: 1rem;
    line-height: 1.5;
    border-radius: 0.25rem;
    transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out,
        border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.onega-btn {
    background-color: #079fb7;
    color: #fff;
}

.onega-btn:hover {
    box-shadow: 0px 10px 20px -10px #079fb7 !important;
}

.sidebar {
    height: 100vh;
    padding: 30px 0;
    width: 285px;
    background: #fcfdff;
    position: fixed;
    left: 0;
    top: 0;
    border: 1px solid #e0e0e0;
}

.separator {
    height: 1px;
    background-color: #e9ecef;
}

.menu-action {
    font-size: 14px;
    color: #6c757d;
    border-radius: 8px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-direction: row;
}

.menu-action:hover {
    background-color: #f0f0f0;
    cursor: pointer;
    border-radius: 8px;
}

.menu-action.active {
    background-color: #e0f7fb;
    color: #079fb7;
    cursor: pointer;
    border-radius: 8px;
    /* border-left: 4px solid #079fb7; */
    box-shadow: 0 2px 8px rgba(7, 159, 183, 0.08);
    font-weight: 600;
    transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}

.menu-action.active svg {
    color: #079fb7;
    filter: drop-shadow(0 2px 4px rgba(7, 159, 183, 0.1));
}

.text-muted {
    color: #6c757d !important;
}

.storage-info {
    position: absolute;
    /* bottom: 85px; */
    bottom: 20px;
    left: 20px;
    width: calc(100% - 40px);
    border: 1px solid #e0e0e0;
    background-color: #fcfdff;
    border-radius: 8px;
    padding: 10px;
    font-size: 14px;
}

.storage-info-label {
    color: #6c757d;
}

.progress {
    width: 100%;
    height: 10px;
    background-color: #e9ecef;
    border-radius: 4px;
    overflow: hidden;
    position: relative;
}

.progress-bar {
    height: 100%;
    background-color: #079fb7;
    transition: width 0.2s ease-in-out;
    border-radius: 4px;
    position: relative;
}

.progress-tooltip {
    position: absolute;
    top: -30px;
    left: 50%;
    transform: translateX(-50%);
    background: #333;
    color: #fff;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
}
</style>
