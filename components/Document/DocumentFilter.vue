<template>
    <div class="filter-container pt-5">
        <button class="refresh-btn" @click="emitFilterChange">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class="text-subtle dark:text-dark-subtle" viewBox="0 0 20 20">
                <path fill="currentColor" fill-rule="evenodd"
                    d="M3.6 9.375c.345 0 .625.28.625.625a5.775 5.775 0 0 0 9.76 4.18h-1.496a.625.625 0 1 1 0-1.25h2.79a.625.625 0 0 1 .679.625V16.4a.625.625 0 1 1-1.25 0v-1.186A7.025 7.025 0 0 1 2.975 10c0-.345.28-.625.625-.625m1.067-6.4c.345 0 .625.28.625.625v1.187a7.02 7.02 0 0 1 6.746-1.51A7.025 7.025 0 0 1 17.025 10a.625.625 0 1 1-1.25 0 5.775 5.775 0 0 0-9.76-4.18h1.496a.625.625 0 0 1 0 1.25h-2.79a.625.625 0 0 1-.679-.625V3.6c0-.345.28-.625.625-.625"
                    clip-rule="evenodd"></path>
            </svg>
        </button>

        <div class="search-box">
            <span class="search-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" class="text-muted dark:text-dark-muted" viewBox="0 0 16 16">
                    <path fill="currentColor" fill-rule="evenodd" d="M2 7.03a5.03 5.03 0 1 1 8.922 3.185l2.932 2.932a.5.5 0 1 1-.708.707l-2.931-2.932A5.03 5.03 0 0 1 2 7.03M7.03 3a4.03 4.03 0 1 0 0 8.06 4.03 4.03 0 0 0 0-8.06" clip-rule="evenodd" />
                </svg>
            </span>
            <input type="text" placeholder="Search title" class="search-input" v-model="filterSearch">
        </div>

        <vs-select v-model="filterDate" placeholder="Last 30 Days" color="#079FB7">
            <vs-option-group>
                <div slot="title">
                    Document Period
                </div>
                <vs-option label="Last 30 Days" value="LAST_30_DAYS"><b>Last 30 Days</b></vs-option>
                <vs-option label="Last 3 months" value="LAST_3_MONTHS"><b>Last 3 months</b></vs-option>
                <vs-option label="Last 6 months" value="LAST_6_MONTHS"><b>Last 6 months</b></vs-option>
                <vs-option label="All time" value="ALL_TIME">
                    <div style="display: flex; flex-direction: column;">
                        <b>All time</b>
                        <span class="text-muted" style="font-size: 12px;">This may take more time</span>
                    </div>
                </vs-option>
            </vs-option-group>
        </vs-select>

        <vs-select v-model="filterCategory" placeholder="Category" color="#079FB7">
            <vs-option label="All Category" value="all"><b>All Category</b></vs-option>
            <vs-option label="Document" value="document"><b>Document</b></vs-option>
            <vs-option label="Official Memo" value="official_memo"><b>Official Memo</b></vs-option>
            <vs-option label="Assignment Letter" value="assignment_letter"><b>Assignment Letter</b></vs-option>
            <vs-option label="Invitation" value="invitation"><b>Invitation</b></vs-option>
            <vs-option label="Others" value="others"><b>Others</b></vs-option>
        </vs-select>

        <vs-select v-model="filterUrgency" placeholder="Urgency" color="#079FB7">
            <vs-option label="All Urgency" value="all"><b>All Urgency</b></vs-option>
            <vs-option label="Normal" value="normal"><b>Normal</b></vs-option>
            <vs-option label="Urgent" value="urgent"><b>Urgent</b></vs-option>
        </vs-select>

        <vs-button v-show="showResetButton" flat color="#4FD1F9" class="reset-btn" @click="resetFilter">
            Reset
        </vs-button>
    </div>
</template>

<script>
import _ from "lodash";
import { mapState } from "vuex";

export default {
    name: "DocumentFilter",
    data() {
        return {
            filterSearch: "",
            filterDate: "LAST_30_DAYS",
            filterCategory: "all",
            filterUrgency: "all",
            suppressEmit: false,
        };
    },
    computed: {
        ...mapState("document", ["activeTab"]),
        debouncedEmitChange() {
            return _.debounce(this.emitFilterChange, 700);
        },
        showResetButton() {
            return (
                this.filterSearch !== "" ||
                this.filterDate !== "LAST_30_DAYS" ||
                this.filterCategory !== "all" ||
                this.filterUrgency !== "all"
            );
        }
    },
    watch: {
        filterSearch() {
            if (!this.suppressEmit) {
                this.debouncedEmitChange();
            }
        },
        filterDate() {
            if (!this.suppressEmit) {
                this.emitFilterChange();
            }
        },
        filterCategory() {
            if (!this.suppressEmit) {
                this.emitFilterChange();
            }
        },
        filterUrgency() {
            if (!this.suppressEmit) {
                this.emitFilterChange();
            }
        },
        async activeTab() {
            this.resetFilter()
        }
    },
    mounted() {
        this.emitFilterChange();
    },
    methods: {
        emitFilterChange() {
            this.$emit("filter-changed", {
                search: this.filterSearch,
                date: this.filterDate,
                category: this.filterCategory,
                urgency: this.filterUrgency,
            });
        },
        resetFilter() {
            this.suppressEmit = true;
            this.filterSearch = "";
            this.filterDate = "LAST_30_DAYS";
            this.filterCategory = "all";
            this.filterUrgency = "all";
            this.$nextTick(() => {
                this.suppressEmit = false;
                this.emitFilterChange();
            });
        }
    }
};
</script>

<style scoped>
.refresh-btn {
    background: #fcfdff;
    border: 1px solid transparent;
    border-radius: 8px;
    cursor: pointer;
    transition: border-color 0.2s, background-color 0.2s;
    padding: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.refresh-btn:hover {
    border: 1px solid #4FD1F9;
    background-color: #4FD1F920;
    color: #4FD1F9;
}

.text-muted {
    color: #adb5bd;
}

.filter-container {
    display: flex;
    gap: 8px;
    align-items: center;
    font-family: sans-serif;
}

.search-box {
    position: relative;
    display: inline-block;
    width: 300px;
}

.search-icon {
    position: absolute;
    top: 50%;
    left: 10px;
    transform: translateY(-50%);
    color: #888;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.search-input {
    width: 100%;
    padding: 12.5px 12px 12.5px 36px;
    /* extra left padding for SVG */
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 14px;
    box-sizing: border-box;
}

.reset-btn {
    padding: 7px 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    /* color: #0075d9; */
    /* text-decoration: underline; */
}
</style>
