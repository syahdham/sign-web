<template>
    <div class="py-5">
        <Sidebar />
        <div class="settings-container">
            <h2>Security</h2>
            <p>Your account information content here...</p>
        </div>
    </div>
</template>

<script>
import Sidebar from "../../components/Settings/SettingsSidebar.vue";

export default {
    name: 'SecuritySettings',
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
