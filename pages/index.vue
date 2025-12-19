<template>
    <div>
        <div class="banner">
            <div class="container px-10 mx-10 py-10">
                <vs-row>
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" w="4">
                        <div class="mx-3 p-4">
                            <h3>Welcome Back,</h3>
                            <h1>{{ currentUser.name }}</h1>
                        </div>
                    </vs-col>
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" w="8">
                        <vs-row>
                            <vs-col vs-type="flex" vs-justify="center" vs-align="center" w="4">
                                <div class="recap-panel mx-3 p-4">
                                    <h1 class="recap-number">--</h1>
                                    <span class="recap-information">Action Required</span>
                                </div>
                            </vs-col>
                            <vs-col vs-type="flex" vs-justify="center" vs-align="center" w="4">
                                <div class="recap-panel mx-3 p-4">
                                    <h1 class="recap-number">--</h1>
                                    <span class="recap-information">Waiting for Others</span>
                                </div>
                            </vs-col>
                            <vs-col vs-type="flex" vs-justify="center" vs-align="center" w="4">
                                <div class="recap-panel mx-3 p-4">
                                    <h1 class="recap-number">--</h1>
                                    <span class="recap-information">Completed</span>
                                </div>
                            </vs-col>
                        </vs-row>
                    </vs-col>
                </vs-row>
            </div>
        </div>
        <div class="container px-10 mx-10 pt-10">
            <vs-row>
                <vs-col vs-type="flex" vs-justify="center" vs-align="center" w="6">
                    <div class="signature-panel" @click="gotoPage('/document/create')">
                        <h3>Sign Documents</h3>
                        <div class="mt-2">Submit documents to be signed by others or yourself.</div>
                    </div>
                </vs-col>
                <vs-col vs-type="flex" vs-justify="center" vs-align="center" w="6">
                    <div class="signature-panel">
                        <h3>Validate Digital Signature</h3>
                        <div class="mt-2">Check the validation of digital signatures on documents.</div>
                    </div>
                </vs-col>
            </vs-row>
        </div>
    </div>
</template>

<script>
import { mapState } from "vuex";

export default {
    data() {
        return {};
    },
    computed: {
        ...mapState("authorization", ["accounts", "selectedAccount"]),
        currentUser() {
            return this.$auth.$state.user;
        },
    },
    mounted() {
        this.fetchRecapData();
    },
    methods: {
        gotoPage(target) {
            this.$router.push(target);
        },
        fetchRecapData() {
            // Fetch recap data from the API or Vuex store
            // This is a placeholder for actual data fetching logic
            // You can replace this with an API call or Vuex action to get real data
            console.log("Fetching recap data...");
        }
    },
};
</script>

<style scoped>
.banner {
    background-color: #defafe;
    color: #079FB7;
}

.recap-panel {
    border-radius: 8px;
}

.recap-panel:hover {
    background-color: #b2ebf2;
    cursor: pointer;
}

.recap-number {
    font-size: 40px;
}

.signature-panel {
    padding: 3rem;
    margin: 0 1rem;
    min-height: 200px;
    background-color: #f4f8fb;
    border: 2px dashed #b2ebf2;
    border-radius: 8px;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
}

.signature-panel:hover {
    background-color: #e0f7fa;
    cursor: pointer;
}
</style>
