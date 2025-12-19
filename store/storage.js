const URL = '/storage';

export default {
    namespaced: true,
    state: {
        usedStorage: 0,
        totalStorage: 0,
        storagePercentage: 0
    },
    mutations: {
        SET_STORAGE_USAGE(state, data) {
            state.usedStorage = data.used;
            state.totalStorage = data.total;
            state.storagePercentage = Math.round((data.used / data.total) * 100);
        },
    },
    actions: {
        async getStorageUsage({ commit }) {
            try {
                const { data } = await this.$axios.get(`${URL}/usage`);
                commit("SET_STORAGE_USAGE", data.data);
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        },
    }
};
