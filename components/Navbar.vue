<template>
    <div class="examplex">
        <vs-navbar square class="shadow">
            <template v-if="showNavbarMenuItems" #left>
                <div class="ml-3 mr-5 my-3 pt-2" @click="gotoPage('/')">
<!--                  <img src="~/assets/images/logo-onega-id.png" class="navbar-logo" alt="Onega Sign" />-->
                  <img src="~/assets/images/logo-pt-badak.png" class="navbar-logo" alt="Onega Sign" style="width: 50px;height: auto" />
                </div>
                <vs-navbar-item :active="currentPage == 'index'" id="home" @click="gotoPage('/')">
                    <span class="navbar-item px-2">Home</span>
                </vs-navbar-item>
                <vs-navbar-item :active="currentPage == 'document'" id="docs" @click="gotoPage('/document')">
                    <span class="navbar-item px-2">Documents</span>
                </vs-navbar-item>
                <!-- <vs-navbar-item :active="currentPage == 'reports'" id="reports" @click="gotoPage('/reports')">
                    <span class="navbar-item px-2">Reports</span>
                </vs-navbar-item> -->
            </template>
            <template v-else #left>
                <div class="ml-3 mr-5 my-3 pt-2" @click="gotoPage('/')">
<!--                  <img src="~/assets/images/logo-onega-id.png" class="navbar-logo" alt="Onega Sign" />-->
                  <img src="~/assets/images/logo-pt-badak.png" class="navbar-logo" alt="Onega Sign" style="width: 50px;height: auto" />
                </div>
            </template>
            <template #right>
                <vs-avatar circle badge-color="danger" badge-position="top-right" color="#ffffff" class="mr-3 bg-white">
                    <img src="~/assets/icons/notification.svg" style="height: 5em; width: 5em" />
                    <template #badge> 28 </template>
                </vs-avatar>

                <vs-avatar size="43" circle color="#000000" style="margin-top: 4px; cursor: pointer" @click.stop="toggleAvatarDropdown">
                    <img v-if="currentUser.user_profile.profile_picture" :src="currentUser.user_profile.profile_picture" style="width: 4em; height: 4em;" alt="" />
                    <template #text v-if="!currentUser.user_profile.profile_picture">
                        {{ currentUser.name }}
                    </template>
                </vs-avatar>

                <transition name="fade-slide">
                    <div ref="avatarDropdown" class="avatar-dropdown" v-if="showAvatarDropdown">
                        <div class="px-3 pt-4">
                            <div style="font-size: 12px; color: #5b6778" class="mb-3">
                                PROFILE
                            </div>
                            <vs-row style="align-items: center">
                                <vs-col w="3">
                                    <vs-avatar size="43" circle color="#000000" style="margin-top: 4px; cursor: pointer" @click="showProfileDialog = !showProfileDialog">
                                        <img v-if="currentUser.user_profile.profile_picture" :src="currentUser.user_profile.profile_picture" style="width: 4em; height: 4em;" alt="" />
                                        <template #text v-if="!currentUser.user_profile.profile_picture">
                                            {{ currentUser.name }}
                                        </template>
                                    </vs-avatar>
                                </vs-col>
                                <vs-col w="9" class="text-left">
                                    <h5 class="profile-name" :title="currentUser.name">
                                        {{ currentUser.name }}
                                    </h5>
                                    <div class="profile-email">{{ currentUser.email }}</div>
                                </vs-col>
                            </vs-row>
                        </div>
                        <div class="mb-2">
                            <div class="separator my-2"></div>
                            <div class="menu-action mx-2 px-3 py-2" @click.prevent="gotoPage('/settings')">
                                <span style="display: flex; align-items: center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
                                        <path fill="currentColor" fill-rule="evenodd"
                                            d="M7.844 4.02A1.336 1.336 0 0 1 9.15 2.976h1.703c.626 0 1.169.435 1.304 1.046l.186.836c.005.02.026.063.091.094q.39.188.742.432c.06.04.107.038.127.032l.944-.298a1.336 1.336 0 0 1 1.559.607l.852 1.475c.313.543.207 1.23-.254 1.653l-.772.708c-.015.013-.04.052-.037.122a6 6 0 0 1-.022.91c-.007.074.02.116.035.13l.796.73c.461.423.567 1.11.254 1.652l-.852 1.476c-.313.542-.961.794-1.559.606l-1.26-.397c-.019-.005-.062-.008-.119.025a6 6 0 0 1-.434.234c-.065.031-.086.074-.09.094l-.187.836a1.336 1.336 0 0 1-1.304 1.047H9.15a1.336 1.336 0 0 1-1.305-1.047l-.186-.836c-.004-.02-.026-.063-.09-.094a6 6 0 0 1-.434-.234c-.057-.033-.1-.03-.119-.025l-1.26.397a1.336 1.336 0 0 1-1.56-.606l-.85-1.476a1.336 1.336 0 0 1 .253-1.652l.796-.73c.015-.014.042-.056.034-.13a6 6 0 0 1-.022-.91c.004-.07-.021-.109-.036-.122l-.772-.708a1.336 1.336 0 0 1-.254-1.653l.852-1.475c.313-.542.96-.795 1.558-.607l.944.298c.02.006.068.008.127-.032q.353-.244.742-.432c.065-.031.087-.074.091-.094zm1.305.205a.086.086 0 0 0-.085.067l-.185.837a1.4 1.4 0 0 1-.768.948q-.302.147-.577.335c-.332.23-.776.332-1.21.195l-.945-.297a.086.086 0 0 0-.1.039l-.852 1.475a.086.086 0 0 0 .016.107l.772.708c.326.3.461.72.44 1.113a4.4 4.4 0 0 0 .016.709 1.4 1.4 0 0 1-.433 1.182l-.795.73a.086.086 0 0 0-.016.107l.851 1.475c.02.035.062.051.1.039l1.262-.397a1.4 1.4 0 0 1 1.134.144q.165.098.337.181a1.4 1.4 0 0 1 .768.949l.185.836c.01.04.044.068.085.068h1.703c.04 0 .075-.028.084-.068l.186-.836a1.4 1.4 0 0 1 .768-.949q.172-.083.337-.181c.321-.192.732-.27 1.134-.144l1.26.397a.086.086 0 0 0 .101-.04l.852-1.475a.086.086 0 0 0-.016-.106l-.796-.73a1.4 1.4 0 0 1-.433-1.182 4.4 4.4 0 0 0 .017-.71 1.4 1.4 0 0 1 .44-1.112l.772-.708a.086.086 0 0 0 .016-.107l-.852-1.475a.086.086 0 0 0-.1-.04l-.944.298a1.4 1.4 0 0 1-1.212-.195 4.4 4.4 0 0 0-.576-.335 1.4 1.4 0 0 1-.768-.949l-.186-.836a.086.086 0 0 0-.084-.067zM7.242 10a2.758 2.758 0 1 0 5.517 0 2.758 2.758 0 0 0-5.517 0M10 8.49a1.508 1.508 0 1 1 0 3.017 1.508 1.508 0 0 1 0-3.017"
                                            clip-rule="evenodd">
                                        </path>
                                    </svg>
                                    <span class="ml-2 fw-600">
                                        Personal Settings
                                    </span>
                                </span>
                            </div>
                            <div class="separator my-2"></div>
                            <div class="menu-action mx-2 px-3 py-2 danger" @click.prevent="signOut">
                                <span style="display: flex; align-items: center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" class="text-danger dark:text-dark-danger" viewBox="0 0 20 20">
                                        <path fill="currentColor" fill-rule="evenodd"
                                            d="M5.733 4.225c-.833 0-1.508.675-1.508 1.508v8.534c0 .833.675 1.508 1.508 1.508H10a.625.625 0 1 1 0 1.25H5.733a2.76 2.76 0 0 1-2.758-2.758V5.733a2.76 2.76 0 0 1 2.758-2.758H10a.625.625 0 1 1 0 1.25zm6.67 1.777a.625.625 0 0 1 .883 0l3.556 3.556a.625.625 0 0 1 0 .884l-3.555 3.555a.625.625 0 1 1-.884-.884l2.488-2.488H7.867a.625.625 0 1 1 0-1.25h7.024l-2.488-2.489a.625.625 0 0 1 0-.884"
                                            clip-rule="evenodd">
                                        </path>
                                    </svg>
                                    <span class="ml-2 fw-600">
                                        Log out
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                </transition>
            </template>
        </vs-navbar>
    </div>
</template>

<script>
import { mapState } from "vuex";

export default {
    data() {
        return {
            showAvatarDropdown: false,
            showNavbarMenuItems: true,
        };
    },
    computed: {
        ...mapState("authorization", ["accounts", "selectedAccount"]),
        currentPage() {
            return this.$route.name;
        },
        currentUser() {
            return this.$auth.$state.user;
        },
    },
    mounted() {
        this.setShowNavbarMenuItem();
        document.addEventListener("click", this.handleClickOutside);
    },
    beforeDestroy() {
        document.removeEventListener("click", this.handleClickOutside);
    },
    methods: {
        gotoPage(target) {
            this.toggleAvatarDropdown();
            this.$router.push(target);
        },
        setShowNavbarMenuItem(path = this.$route.path) {
            const hideMenuItems = ['/settings/account-information', '/settings/electronic-certificate', '/settings/signatures', '/settings/security', '/settings/activity',];
            this.showNavbarMenuItems = !hideMenuItems.includes(path);

            this.$nextTick(() => {
                const line = this.$el.querySelector('.vs-navbar__line');
                if (line) {
                    if (!this.showNavbarMenuItems) {
                        line.classList.add('hide');
                    } else {
                        line.classList.remove('hide');
                    }
                }
            });
        },
        addAccount() {
            this.isDialogShow = true;
        },
        addNewAccount() {
            this.isDialogShow = false;
            this.isLoginDialogShow = true;
        },
        signOut() {
            this.$store.dispatch("authorization/logout")
            window.location.reload();
        },
        handleClickOutside(event) {
            const dropdown = this.$el.querySelector(".avatar-dropdown");
            const avatar = this.$el.querySelector(".vs-avatar");

            if (dropdown && !dropdown.contains(event.target) && avatar && !avatar.contains(event.target)) {
                this.showAvatarDropdown = false;
                document.removeEventListener("click", this.handleClickOutside);
            }
        },
        toggleAvatarDropdown() {
            this.showAvatarDropdown = !this.showAvatarDropdown;

            if (this.showAvatarDropdown) {
                this.$nextTick(() => {
                    document.addEventListener("click", this.handleClickOutside);
                });
            } else {
                document.removeEventListener("click", this.handleClickOutside);
            }
        },
    },
    watch: {
        '$route.path'(newPath) {
            this.setShowNavbarMenuItem(newPath);
        }
    }
};
</script>

<style scoped>
.navbar-logo {
    height: 24px;
    width: auto;
}

.navbar-item {
    font-size: 15px;
    font-weight: 600;
}

.badge-notification {
    top: -2px;
    right: 1px;
    z-index: 2;
    background-color: #c1272d !important;
}

.bg-white {
    background-color: #ffffff !important;
}

.d-none {
    display: none;
}

.d-block {
    display: block;
}

.avatar-dropdown {
    position: absolute;
    top: 75px;
    right: 10px;
    min-width: 250px;
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.manage-account-btn {
    padding: 5px 10px;
    border-radius: 8px;
}

.profile-name {
    font-size: 16px;
    font-weight: 600;
    color: #000000;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 140px;
}

.profile-email {
    font-size: 12px;
    color: #5b6778;
}

.separator {
    height: 1px;
    background-color: #e9ecef;
}

.btn {
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 14px;
    color: #000000;
    border: none;
}

.menu-action {
    font-size: 14px;
    color: #000000;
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

.danger {
    color: #c1272d;
    font-display: bold;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

.fade-slide-enter-to,
.fade-slide-leave-from {
    opacity: 1;
    transform: translateY(0);
}

.vs-navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
}

.shadow {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
</style>
