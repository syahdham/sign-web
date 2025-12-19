<template>
    <div>
        <navbar v-if="showNavbar" />
        <div :class="showNavbar ? 'pt-5 mt-1' : ''">
            <Nuxt />
        </div>
        <div v-if="showFooter" class="footer">
            Copyright © 2025 Onega Sign. All rights reserved
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            showNavbar: true,
            showFooter: true,
        };
    },
    mounted() {
        this.setShowNavbar();
        this.setShowFooter();
        this.setOverflow();
    },
    methods: {
        setShowNavbar(name = this.$route.name) {
            const hideNavbarPages = ['document-create', 'document-edit', 'document-id', 'document-id-sign'];
            this.showNavbar = !hideNavbarPages.includes(name);
        },
        setShowFooter(name = this.$route.name) {
            const hideFooterPages = ['document'];
            this.showFooter = !hideFooterPages.includes(name);
        },
        setOverflow(name = this.$route.name) {
            const hideOverflowPages = ['document'];
            let showOverflow = !hideOverflowPages.includes(name);
            if (!showOverflow) {
                document.body.classList.add('body-no-overflow');
            } else {
                document.body.classList.remove('body-no-overflow');
            }
        }
    },
    watch: {
        '$route.name'(newName) {
            this.setShowNavbar(newName);
            this.setShowFooter(newName);
            this.setOverflow(newName);
        }
    }
};
</script>

<style>
html {
    /* font-family: 'HelveticaNeueLight', 'Arial', sans-serif; */
    /* font-family: "Arial", sans-serif; */
    font-size: 16px;
    word-spacing: 1px;
    -ms-text-size-adjust: 100%;
    -webkit-text-size-adjust: 100%;
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    box-sizing: border-box;
    background: #fcfdff;
}

*,
*::before,
*::after {
    box-sizing: border-box;
    margin: 0;
}

.button--green {
    display: inline-block;
    border-radius: 4px;
    border: 1px solid #3b8070;
    color: #3b8070;
    text-decoration: none;
    padding: 10px 30px;
}

.button--green:hover {
    color: #fff;
    background-color: #3b8070;
}

.button--grey {
    display: inline-block;
    border-radius: 4px;
    border: 1px solid #35495e;
    color: #35495e;
    text-decoration: none;
    padding: 10px 30px;
    margin-left: 15px;
}

.button--grey:hover {
    color: #fff;
    background-color: #35495e;
}

.main-container {
    padding: 30px;
    max-width: 100%;
}

@media (max-width: 600px) {
    .main-container {
        margin-left: 0;
        padding: 30px;
        max-width: 100%;
    }
}

.footer {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    background-color: #ffffff;
    text-align: center;
    height: 65px;
    font-size: 12px;
    color: #666;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
    border-top: 1px solid #e0e0e0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
}
</style>
