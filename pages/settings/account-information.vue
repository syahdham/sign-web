<template>
    <div class="py-5">
        <Sidebar />
        <div class="settings-container">
            <h2>Account Information</h2>

        </div>
    </div>
</template>

<script>
import Sidebar from "../../components/Settings/SettingsSidebar.vue";

export default {
    name: 'AccountInformationSettings',
    components: {
        Sidebar
    }
}
</script>

<style scoped>
.settings-container {
    margin-left: 285px;
    padding-top: 35px;
    padding-left: 10rem;
    padding-right: 10rem;
}
</style>
