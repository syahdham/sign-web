<template>
    <div class="dropdown-container">
        <button class="vs-con-dropdown" @click="toggleDropdown">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
                <path fill="currentColor" d="M8 4.667a1 1 0 1 1 0-2 1 1 0 0 1 0 2M8 9a1 1 0 1 1 0-2 1 1 0 0 1 0 2M8 13.333a1 1 0 1 1 0-2 1 1 0 0 1 0 2"></path>
            </svg>
        </button>

        <div class="con-vs-dropdown--menu vs-dropdown-menu" :class="isOpen ? 'vs-dropdown--open' : 'vs-dropdown--close'" ref="dropdownMenu">
            <ul class="vs-component vs-dropdown--menu">
                <li class="vs-component mb-1" v-if="canShowDocument">
                    <h6 class="vs-dropdown-header">OPTIONS</h6>
                </li>

                <!-- Sign Document -->
                <li class="vs-component vs-dropdown--item mb-2" v-if="canShowDocument">
                    <div class="vs-dropdown--item-link" @click="handleAction('sign')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="mr-2 text-subtle dark:text-dark-subtle" viewBox="0 0 16 16">
                            <path fill="currentColor" fill-rule="evenodd"
                                d="M3 4.143a2.43 2.43 0 0 1 2.429-2.43H8.34a1.78 1.78 0 0 1 1.306.568L12.52 5.36A1.79 1.79 0 0 1 13 6.578v5.279a2.43 2.43 0 0 1-2.428 2.428H5.429A2.43 2.43 0 0 1 3 11.857zm2.429-1.43c-.79 0-1.429.64-1.429 1.43v7.714c0 .789.64 1.428 1.429 1.428h5.143c.789 0 1.428-.64 1.428-1.428V6.57H9.93c-.987 0-1.786-.8-1.786-1.785V2.714zm3.714.494v1.579c0 .434.352.785.786.785h1.421z"
                                clip-rule="evenodd"></path>
                        </svg>
                        Show Document
                    </div>
                </li>

                <!-- Download -->
                <li class="vs-component vs-dropdown--item mb-2" v-if="document.conditions.canDownloadDocument">
                    <div class="vs-dropdown--item-link" @click="handleAction('download')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="mr-2 text-subtle dark:text-dark-subtle" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M12.75 3.75a.75.75 0 0 0-1.5 0v10.051l-3.177-3.313a.75.75 0 0 0-1.083 1.038l4.469 4.66a.75.75 0 0 0 1.082 0l4.47-4.66a.75.75 0 0 0-1.084-1.038L12.75 13.8z"></path>
                            <path fill="currentColor" d="M4.5 14.75a.75.75 0 1 0-1.5 0v2.75A3.5 3.5 0 0 0 6.5 21h11a3.5 3.5 0 0 0 3.5-3.5v-2.75a.75.75 0 1 0-1.5 0v2.75a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2z"></path>
                        </svg>
                        Download
                    </div>
                </li>

                <!-- History -->
                <li class="vs-component vs-dropdown--item mb-2" v-if="document.conditions.canAuditDocument">
                    <div class="vs-dropdown--item-link" @click="handleAction('history')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="mr-2 text-subtle dark:text-dark-subtle" viewBox="0 0 24 24">
                            <path fill="currentColor" fill-rule="evenodd"
                                d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12m10-8.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17m0 2.611a.75.75 0 0 0-.75.75v5.45l3.303 3.303a.75.75 0 0 0 1.06-1.061l-2.863-2.864V6.861a.75.75 0 0 0-.75-.75"
                                clip-rule="evenodd"></path>
                        </svg>
                        History
                    </div>
                </li>

                <!-- Archive -->
                <li class="vs-component vs-dropdown--item mb-2" v-if="document.conditions.canArchiveDocument">
                    <div class="vs-dropdown--item-link" @click="handleAction('archive')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="mr-2 text-subtle dark:text-dark-subtle" viewBox="0 0 24 24">
                            <path fill="currentColor" fill-rule="evenodd"
                                d="M3 5.297c0-.984.797-1.781 1.781-1.781H19.22c.983 0 1.781.797 1.781 1.78v3.095c0 .716-.422 1.333-1.031 1.616v8.696c0 .984-.798 1.781-1.782 1.781H5.813a1.78 1.78 0 0 1-1.78-1.78v-8.697A1.78 1.78 0 0 1 3 8.39zm1.781-.281a.28.28 0 0 0-.281.28v3.095c0 .155.126.28.281.28H19.22a.28.28 0 0 0 .281-.28V5.297a.28.28 0 0 0-.281-.281zm.75 5.156v8.531c0 .155.126.281.282.281h12.375a.28.28 0 0 0 .28-.28v-8.532zm3.657 2.344c0 .414.335.75.75.75h4.124a.75.75 0 0 0 0-1.5H9.939a.75.75 0 0 0-.75.75"
                                clip-rule="evenodd"></path>
                        </svg>
                        Archive
                    </div>
                </li>

                <!-- Copy Link -->
                <li class="vs-component vs-dropdown--item mb-2" v-if="document.conditions.canShareDocument">
                    <div class="vs-dropdown--item-link" @click="handleAction('share')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="mr-2 text-subtle dark:text-dark-subtle" viewBox="0 0 24 24">
                            <path fill="currentColor" fill-rule="evenodd"
                                d="M7.511 9.47c1.03-1.755 3.305-2.349 5.067-1.349a3.617 3.617 0 0 1 1.346 4.98l-.198.343a.75.75 0 0 1-1.299-.75l.202-.35c.6-1.02.246-2.33-.791-2.918-1.057-.6-2.422-.237-3.034.803l-2.921 4.973a2.14 2.14 0 0 0 .8 2.953c1.045.593 2.395.235 2.999-.794l.184-.314a.75.75 0 0 1 1.293.76l-.184.314c-1.024 1.742-3.282 2.332-5.032 1.339a3.643 3.643 0 0 1-1.354-5.017zm5.513-3.591c1.023-1.742 3.281-2.332 5.032-1.339a3.643 3.643 0 0 1 1.353 5.017l-2.921 4.973c-1.031 1.755-3.305 2.349-5.067 1.349a3.617 3.617 0 0 1-1.346-4.98l.2-.346a.75.75 0 0 1 1.298.75l-.203.353c-.6 1.02-.246 2.33.79 2.918 1.058.6 2.423.237 3.034-.803l2.922-4.974a2.14 2.14 0 0 0-.8-2.952c-1.045-.593-2.395-.235-2.999.794l-.184.313a.75.75 0 1 1-1.293-.76z"
                                clip-rule="evenodd"></path>
                        </svg>
                        Copy Link
                    </div>
                </li>

                <!-- Retract -->
                <li class="vs-component vs-dropdown--item mb-2" v-if="document.conditions.canRetractDocument">
                    <div class="vs-dropdown--item-link" @click="handleAction('retract')">
                        <svg fill="#000000" width="24px" height="24px" viewBox="0 0 270.92 270.92" class="mr-2 text-subtle dark:text-dark-subtle" stroke="#000000" stroke-width="4.0638">
                            <path class="fil0"
                                d="M219.5 66.52l-29.01 -29.14c-2.65,-2.66 -6.33,-4.2 -10.09,-4.2l-84.29 0c-11.36,0 -20.6,9.25 -20.6,20.61l0 40.18c0,1.95 1.58,3.53 3.53,3.53 1.95,0 3.53,-1.58 3.53,-3.53l0 -40.18c0,-7.47 6.07,-13.55 13.54,-13.55l84.29 0c1.91,0 3.76,0.77 5.09,2.11l29.01 29.14c1.35,1.36 2.1,3.16 2.1,5.07l0 140.59c0,7.48 -6.08,13.55 -13.54,13.55l-106.95 0c-7.47,0 -13.54,-6.07 -13.54,-13.55l0 -40.15c0,-1.95 -1.58,-3.53 -3.53,-3.53 -1.95,0 -3.53,1.58 -3.53,3.53l0 40.15c0,11.36 9.24,20.6 20.6,20.6l106.95 0c11.35,0 20.59,-9.24 20.59,-20.6l0 -140.59c0,-3.79 -1.47,-7.36 -4.15,-10.04zm-132.95 81.43c0.69,0.69 1.59,1.03 2.48,1.03 0.91,0 1.81,-0.34 2.5,-1.03 1.37,-1.38 1.37,-3.61 0,-4.98l-7.5 -7.5 7.5 -7.5c1.37,-1.38 1.37,-3.6 0,-4.99 -1.38,-1.37 -3.61,-1.37 -4.98,0l-7.51 7.5 -7.5 -7.5c-1.37,-1.37 -3.6,-1.37 -4.98,0 -1.37,1.39 -1.37,3.61 0,4.99l7.49 7.5 -7.49 7.5c-1.37,1.37 -1.37,3.6 0,4.98 0.69,0.69 1.6,1.03 2.48,1.03 0.91,0 1.81,-0.34 2.5,-1.03l7.5 -7.5 7.51 7.5zm-32.23 -12.48c0,-13.62 11.1,-24.72 24.72,-24.72 13.63,0 24.73,11.1 24.73,24.72 0,13.62 -11.1,24.72 -24.73,24.72 -13.62,0 -24.72,-11.1 -24.72,-24.72zm56.5 0c0,-17.52 -14.26,-31.77 -31.78,-31.77 -17.51,0 -31.77,14.25 -31.77,31.77 0,17.51 14.26,31.77 31.77,31.77 17.52,0 31.78,-14.26 31.78,-31.77zm70.04 -89.74c-1.94,0 -3.52,1.57 -3.52,3.52l0 26.84c0,1.95 1.58,3.53 3.52,3.53l25.69 0c1.95,0 3.53,-1.58 3.53,-3.53 0,-1.95 -1.58,-3.53 -3.53,-3.53l-22.16 0 0 -23.31c0,-1.95 -1.58,-3.52 -3.53,-3.52z">
                            </path>
                        </svg>
                        Retract
                    </div>
                </li>

                <!-- Status Section -->
                <li class="vs-component vs-dropdown--item-options divider pt-2">
                    <h6 class="mb-2 vs-dropdown-header">DOCUMENT STATUS</h6>
                    <p class="status-label">{{ document.status_text }}</p>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
export default {
    name: 'DocumentActionDropdown',
    props: {
        document: {
            type: Object,
            required: true
        },
        isOpen: {
            type: Boolean,
            default: false
        },
    },
    computed: {
        canShowDocument() {
            return Object.values(this.document.conditions).some(Boolean);
        }
    },
    methods: {
        toggleDropdown() {
            this.$emit('toggle');
        },
        handleAction(action) {
            this.$emit('action', { action, document: this.document });
            this.$emit('close');
        }
    }
}
</script>

<style scoped>
.vs-con-dropdown {
    border-radius: 8px;
    padding: 10px;
    background-color: transparent;
}

.vs-con-dropdown:hover {
    background: #f3f3f3;
}

.con-vs-dropdown--menu {
    transform: translate(-85%) !important;
    padding-top: 5px !important;
}

.vs-dropdown--menu {
    min-width: 240px;
    padding: 14px !important;
}

.vs-dropdown--item {
    color: #444950;
    font-size: 14px;
    border-radius: 8px;
}

.vs-dropdown--item:hover {
    background-color: #f8f8f8;
    color: #444950;
    font-size: 14px;
}

.vs-dropdown--item-link {
    display: flex;
    align-items: center;
}

.vs-dropdown-header {
    color: #5B6778;
    font-size: 11px;
}

.divider {
    border-top: 1px solid #e1e1e1;
    border-radius: 0;
}

.status-label {
    font-size: 14px;
}

.mr-2 {
    margin-right: 8px;
}

.mb-2 {
    margin-bottom: 8px;
}

.pt-3 {
    padding-top: 12px;
}

.text-subtle {
    color: #6c757d;
}
</style>