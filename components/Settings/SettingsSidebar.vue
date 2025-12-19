<template>
    <div class="sidebar px-3 pt-15">
        <div class="menu-action px-3 py-3 mb-2" :class="currentPage === 'settings-account-information' ? 'active' : ''" @click="gotoPage('/settings/account-information')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class="" viewBox="0 0 20 20">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M2.975 5.733a2.76 2.76 0 0 1 2.758-2.758h8.534a2.76 2.76 0 0 1 2.758 2.758v8.534a2.76 2.76 0 0 1-2.758 2.758H5.733a2.76 2.76 0 0 1-2.758-2.758V5.733m3.426.798V4.225h-.668c-.833 0-1.508.675-1.508 1.508v.798zM4.225 7.78v6.486c0 .833.675 1.508 1.508 1.508h8.534c.833 0 1.508-.675 1.508-1.508V7.78zm2.22 3.016a.625.625 0 0 0-.626.625v2.133a.625.625 0 0 0 1.25 0v-2.133a.625.625 0 0 0-.625-.625m9.33-4.266v-.798c0-.833-.675-1.508-1.508-1.508H7.65v2.306zM8.578 9.375a.625.625 0 0 0-.625.625v3.556a.625.625 0 1 0 1.25 0V10a.625.625 0 0 0-.625-.625m3.442.046a2.404 2.404 0 0 0 .469 4.76.625.625 0 1 0 0-1.25 1.152 1.152 0 1 1 1.153-1.153.625.625 0 1 0 1.25 0A2.402 2.402 0 0 0 12.02 9.42"
                        clip-rule="evenodd"></path>
                </svg>
                <span class="ml-2"> Account Information </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="currentPage === 'settings-electronic-certificate' ? 'active' : ''" @click="gotoPage('/settings/electronic-certificate')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class=" text-subtle dark:text-base-white" viewBox="0 0 20 20">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M4.712 5.062c0-1.037.86-1.877 1.92-1.877h3.604v2.7c0 1.236 1.025 2.239 2.29 2.239h3.368c.241 0 .46-.14.556-.357a.58.58 0 0 0-.113-.64L12.12 2.71A2.32 2.32 0 0 0 10.447 2H6.632C4.902 2 3.5 3.37 3.5 5.062v9.876C3.5 16.63 4.902 18 6.632 18h1.684a.6.6 0 0 0 .606-.593.6.6 0 0 0-.606-.592H6.632c-1.06 0-1.92-.84-1.92-1.877zm9.718 1.876h-1.904a1.066 1.066 0 0 1-1.078-1.053V4.023z"
                        clip-rule="evenodd"></path>
                    <path fill="currentColor" d="M14.588 13.106a.566.566 0 0 0-.816-.785l-1.09 1.134-.44-.49a.566.566 0 0 0-.844.756l.848.944a.566.566 0 0 0 .83.014z"></path>
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M13.396 9.162a.566.566 0 0 0-.792 0l-.997.976-1.394.014a.566.566 0 0 0-.56.56l-.015 1.395-.976.997a.567.567 0 0 0 0 .792l.976.997.014 1.394a.566.566 0 0 0 .56.56l1.395.015.997.976c.22.216.572.216.792 0l.997-.976 1.394-.014a.566.566 0 0 0 .56-.56l.015-1.395.976-.997a.567.567 0 0 0 0-.792l-.976-.997-.014-1.394a.566.566 0 0 0-.56-.56l-1.395-.015zm-1.159 1.944L13 10.36l.763.747c.104.103.244.16.39.162l1.068.011.01 1.068c.002.146.06.286.163.39l.747.763-.747.763a.57.57 0 0 0-.162.39l-.011 1.068-1.068.01a.57.57 0 0 0-.39.163L13 16.64l-.763-.747a.57.57 0 0 0-.39-.162l-1.068-.011-.01-1.068a.57.57 0 0 0-.163-.39L9.86 13.5l.747-.763a.57.57 0 0 0 .162-.39l.011-1.068 1.068-.01a.57.57 0 0 0 .39-.163"
                        clip-rule="evenodd"></path>
                </svg>
                <span class="ml-2"> Electronic Certificate </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="currentPage === 'settings-signatures' ? 'active' : ''" @click="gotoPage('/settings/signatures')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class="" viewBox="0 0 20 20">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M2.43 13.753c0-.345.28-.625.625-.625h.563a.625.625 0 0 1 0 1.25h-.563a.625.625 0 0 1-.625-.625m3.868-2.278A5.8 5.8 0 0 1 4.671 9.99c-.641-.843-1.081-1.84-1.238-2.776-.154-.912-.056-1.905.58-2.574.666-.703 1.714-.838 2.97-.48C8.46 4.58 9.4 5.467 9.929 6.579c.387.816.543 1.73.558 2.633q.068-.015.133-.028c.293-.058.595-.088.87-.048.28.041.615.172.813.51.186.32.162.675.09.963a2 2 0 0 0-.057.336q.043-.024.1-.06a7 7 0 0 0 .58-.477l.086-.074a8.5 8.5 0 0 1 .934-.733c.307-.197.75-.427 1.222-.371.575.067.923.5 1.099 1.03.086.258.16.433.221.547a.625.625 0 0 1 .525 1.12 1.3 1.3 0 0 1-.42.19.92.92 0 0 1-.705-.128 1.5 1.5 0 0 1-.466-.527 4.6 4.6 0 0 1-.341-.808.7.7 0 0 0-.082-.18 1 1 0 0 0-.079.022 1.6 1.6 0 0 0-.298.157 7 7 0 0 0-.79.624l-.091.08c-.233.203-.488.426-.705.57-.248.164-.519.29-.8.326a1.05 1.05 0 0 1-.875-.264c-.239-.225-.333-.527-.359-.797a2.6 2.6 0 0 1 .072-.823 2 2 0 0 0-.302.041 5 5 0 0 0-.443.112l-.001.007c-.153 1.301-.858 2.853-1.7 3.948-.42.548-.916 1.035-1.449 1.309-.553.283-1.23.366-1.827-.086a1.69 1.69 0 0 1-.691-1.276c-.028-.466.12-.93.328-1.342.282-.559.723-1.115 1.22-1.607m1.027-.875a6.4 6.4 0 0 1 1.232-.719q.35-.148.677-.274c.028-.911-.096-1.778-.435-2.491-.377-.792-1.033-1.434-2.157-1.753-1.04-.296-1.513-.083-1.723.138-.242.255-.379.764-.254 1.507.121.719.472 1.53 1.001 2.227.459.603 1.029 1.09 1.66 1.365m.251 1.395.107.023a.625.625 0 0 0 .748-.658c.217-.137.426-.248.615-.328l.004-.002a8 8 0 0 1-1.324 2.686c-.367.477-.729.804-1.029.957-.279.144-.409.101-.501.03a.44.44 0 0 1-.198-.352c-.01-.164.042-.4.196-.705.272-.539.787-1.139 1.382-1.651m2.174 1.758c0-.345.28-.625.625-.625h6.57a.625.625 0 0 1 0 1.25h-6.57a.625.625 0 0 1-.625-.625m1.445-3.55v.002zm1.151.927v-.002zm2.72-.678q0-.002.014.01-.014-.007-.014-.01"
                        clip-rule="evenodd"></path>
                </svg>
                <span class="ml-2"> Signatures & Stamps </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="currentPage === 'settings-security' ? 'active' : ''" @click="gotoPage('/settings/security')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class="" viewBox="0 0 20 20">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M9.755 2.025a.63.63 0 0 1 .49 0l5.8 2.467c.23.098.38.324.38.575v6.578c0 1.953-1.456 3.555-2.835 4.608-.71.54-1.444.973-2.061 1.273-.309.15-.595.269-.839.353-.223.076-.475.146-.69.146s-.467-.07-.69-.146a8 8 0 0 1-.839-.353c-.617-.3-1.352-.732-2.061-1.273-1.379-1.053-2.835-2.655-2.835-4.608V5.067c0-.25.15-.477.38-.575zM4.825 5.48v6.165c0 1.335 1.03 2.61 2.343 3.614.638.486 1.3.876 1.849 1.142.274.133.513.232.699.296.175.06.262.074.28.077h.007a2 2 0 0 0 .281-.078c.186-.063.425-.162.699-.295a11 11 0 0 0 1.848-1.142c1.314-1.003 2.344-2.28 2.344-3.614V5.48L10 3.28z"
                        clip-rule="evenodd"></path>
                </svg>
                <span class="ml-2"> Security </span>
            </span>
        </div>
        <div class="menu-action px-3 py-3 mb-2" :class="currentPage === 'settings-activity' ? 'active' : ''" @click="gotoPage('/settings/activity')">
            <span style="display: flex; align-items: center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class=" text-subtle dark:text-base-white" viewBox="0 0 20 20">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M6.417 11.768a3.74 3.74 0 0 0-2.841 1.31 1.57 1.57 0 0 0-.376 1.02v.186c0 .96.778 1.737 1.737 1.737h3.116a.6.6 0 1 1 0 1.2H4.937A2.937 2.937 0 0 1 2 14.284v-.187c0-.659.235-1.296.663-1.797a4.94 4.94 0 0 1 3.754-1.732h1.636a.6.6 0 1 1 0 1.2zm-2.08-6.052a3.716 3.716 0 1 1 7.431 0 3.716 3.716 0 0 1-7.431 0M8.053 3.2a2.516 2.516 0 1 0 0 5.032 2.516 2.516 0 0 0 0-5.032m.958 10.305a4.495 4.495 0 1 1 8.989 0 4.495 4.495 0 0 1-8.99 0m4.494-3.294a3.295 3.295 0 1 0 0 6.589 3.295 3.295 0 0 0 0-6.59m0 1.136a.6.6 0 0 1 .6.6v1.31l.993.992a.6.6 0 1 1-.849.849l-1.344-1.344v-1.807a.6.6 0 0 1 .6-.6"
                        clip-rule="evenodd"></path>
                </svg>
                <span class="ml-2"> Account Activity </span>
            </span>
        </div>
    </div>
</template>

<script>
export default {
    name: "SettingsSidebar",
    data() {
        return {
        };
    },
    computed: {
        currentPage() {
            return this.$route.name;
        },
    },
    mounted() { },
    methods: {
        gotoPage(target) {
            this.$router.push(target);
        },
    },
    watch: {
    }
};
</script>

<style scoped>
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
</style>
