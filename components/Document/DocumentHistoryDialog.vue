<template>
    <vs-dialog v-model="isDialogVisible" class="history-dialog">
        <template #header>
            <h4 class="not-margin">
                Document History
            </h4>
        </template>

        <div v-if="docHistory">
            <div class="header">
                <div class="info-grid">
                    <div class="left-column">
                        <div class="info-item">
                            <div class="info-label">Subject</div>
                            <div class="info-value">{{ document.title }}</div>
                        </div>

                        <div class="info-item">
                            <div class="info-label">Document ID</div>
                            <div class="info-value envelope-id">{{ document.id }}</div>
                        </div>
                    </div>

                    <div class="right-column">
                        <div class="info-item">
                            <div class="info-label">Date Sent</div>
                            <div class="info-value">{{ formatDate(document.created_at) }}</div>
                        </div>

                        <div class="info-item">
                            <div class="info-label">Status</div>
                            <div class="info-value">{{ document.status_text }}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="activities-section">
                <h2 class="activities-title">Activities</h2>

                <table class="activities-table">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>User</th>
                            <th>Activity</th>
                        </tr>
                    </thead>
                </table>
                <div class="activities-table-overflow">
                    <table class="activities-table">
                        <tbody>
                            <tr v-for="(log, i) in docHistory" :key="i">
                                <td class="time-cell">{{ formatDate(log.date) }}</td>
                                <td class="user-cell">
                                    <div class="recipient-detail">
                                        <div class="recipient-name">
                                            <h4>{{ log.user.name }}</h4>
                                            <small>{{ log.user.email }}</small>
                                        </div>
                                    </div>
                                    <!-- <div class="user-detail">api: 149.108.210.112</div> -->
                                </td>
                                <td class="activity-cell">{{ log.action }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <template #footer>
            <div class="footer-dialog">

            </div>
        </template>
    </vs-dialog>
</template>

<script>
import { mapState } from "vuex";

export default {
    name: "DocumentHistoryDialog",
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
            docHistory: null,
        }
    },
    computed: {
        ...mapState("document", ["documentHistory"]),
        isDialogVisible: {
            get() {
                return this.active && this.dataLoaded;
            },
            set(value) {
                this.$emit('update:active', value);
            }
        }
    },
    watch: {
        active: {
            immediate: true,
            async handler(newValue) {
                if (newValue && this.document.id) {
                    this.dataLoaded = false;
                    await this.getDocumentHistory();
                } else if (!newValue) {
                    this.dataLoaded = false;
                }
            }
        }
    },
    methods: {
        async getDocumentHistory() {
            const loading = this.$vs.loading({ text: "Fetching document history...", color: "#079FB7" });
            try {
                await this.$store.dispatch("document/getDocumentHistory", this.document.id);
                this.docHistory = this.documentHistory;
                this.dataLoaded = true;
            } catch (error) {
                console.error('Error fetching document history:', error);
                this.$emit('update:active', false);
                this.$vs.notification({
                    color: 'danger',
                    position: 'bottom-right',
                    duration: 5000,
                    progress: 'auto',
                    title: "😥 Oops...",
                    text: "Something went wrong when we're trying to fetch document history..."
                });
            } finally {
                setTimeout(() => {
                    loading.close();
                }, 1000);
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
    }
}
</script>

<style scoped>
.header {
    padding: 20px 30px;
    border-bottom: 1px solid #e9ecef;
}

.info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
}

.info-item {
    margin-bottom: 20px;
}

.info-label {
    font-weight: 600;
    color: #495057;
    font-size: 14px;
    margin-bottom: 4px;
}

.info-value {
    color: #212529;
    font-size: 14px;
}

.info-value.muted {
    color: #6c757d;
}

.activities-section {
    padding: 30px;
}

.activities-table-overflow {
    max-height: 43vh;
    overflow-x: auto;
}

.activities-title {
    font-size: 18px;
    font-weight: 600;
    color: #212529;
    margin-bottom: 20px;
}

.activities-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
}

.activities-table th {
    background-color: #f8f9fa;
    border-bottom: 2px solid #dee2e6;
    padding: 12px 15px;
    text-align: left;
    font-weight: 600;
    color: #495057;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.activities-table td {
    padding: 15px;
    border-bottom: 1px solid #e9ecef;
    vertical-align: top;
}

.activities-table tr:hover {
    background-color: #f8f9fa;
}

.time-cell {
    white-space: nowrap;
    color: #495057;
    font-weight: 500;
}

.user-cell {
    color: #212529;
    font-weight: 500;
}

.recipient-detail {
    display: flex;
    align-items: center;
    gap: 14px;
}

.user-detail {
    color: #6c757d;
    font-size: 11px;
    margin-top: 2px;
}

.action-cell {
    color: #495057;
    font-weight: 500;
}

.activity-cell {
    color: #212529;
    line-height: 1.4;
}

.status-badge {
    display: inline-block;
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.status-created {
    background-color: #e3f2fd;
    color: #1565c0;
}

.status-sent {
    background-color: #f3e5f5;
    color: #7b1fa2;
}

.status-delivered {
    background-color: #e8f5e8;
    color: #2e7d32;
}

.status-completed {
    background-color: #e8f5e8;
    color: #2e7d32;
}

.envelope-id {
    font-family: 'Courier New', monospace;
    font-size: 12px;
    color: #34373a;
}

@media (max-width: 768px) {
    .info-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .container {
        margin: 10px;
        border-radius: 4px;
    }

    .header {
        padding: 15px 20px;
    }

    .activities-section {
        padding: 20px 15px;
    }

    .activities-table {
        font-size: 12px;
    }

    .activities-table th,
    .activities-table td {
        padding: 8px 10px;
    }
}
</style>