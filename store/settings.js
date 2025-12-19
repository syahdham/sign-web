const URL = '/settings';
const URL_CERTIFICATE = URL + '/certificate';
const URL_SIGNATURE = URL + '/signature';

export default {
    namespaced: true,
    state: {
        loading: false,
        userCertificate: {},
        userSignature: localStorage.getItem('auth.signature') ?? null,
        userStamp: []
    },
    mutations: {
        SET_LOADING(state, data) {
            state.loading = data;
        },
        SET_USER_CERTIFICATE(state, data) {
            state.userCertificate = data;
        },
        SET_USER_SIGNATURE(state, data) {
            state.userSignature = data;
        },
        SET_USER_STAMPS(state, data) {
            let userStamp = [];
            console.log(data);
            data.forEach((stamp, index) => {
                userStamp.push({
                    key: index,
                    stamp: `data:image/png;base64,${stamp.stamp}`,
                    type: stamp.type
                });
            });

            this.$auth.$storage.setLocalStorage("stamp", JSON.stringify(userStamp));
            state.userStamp = JSON.parse(localStorage.getItem("auth.stamp"));
        },
    },
    actions: {
        async getUserCertificate({ commit }) {
            try {
                const { data } = await this.$axios.get(`${URL_CERTIFICATE}/get-user-certificate`);
                commit("SET_USER_CERTIFICATE", data.data);
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        },
        async requestUserCertificate({ commit }, params) {
            try {
                const { data } = await this.$axios.post(`${URL_CERTIFICATE}/request-certificate`, params);
                commit("SET_USER_CERTIFICATE", data.data);
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        },
        async generateDefaultSignature({ commit }, { picture }) {
            commit("SET_LOADING", true);

            try {
                let resp = await this.$axios.post(`${URL_SIGNATURE}/save-default-signature`, { picture: picture });

                if (resp.data.stamp) {
                    this.$auth.$storage.setLocalStorage("signature", `data:image/png;base64,${resp.data.stamp}`);
                    commit("SET_USER_SIGNATURE", resp.data.stamp);
                }

                commit("SET_LOADING", false);
                return resp.data;
            } catch (error) {
                commit("SET_LOADING", false);
                throw error;
            }
        },
        async requestStamp({ commit }) {
            commit("SET_LOADING", true);

            try {
                let resp = await this.$axios.get(`${URL_SIGNATURE}/generate-stamp`);
                commit("SET_USER_STAMPS", resp.data.data);
                return resp.data;
            } catch (error) {
                throw error;
            } finally {
                commit("SET_LOADING", false);
            }
        },
        async getSignBlob({ commit }, url) {
            commit("SET_LOADING", true);

            try {
                let resp = await this.$axios.get(url, {
                    responseType: 'blob',
                });

                return resp.data;
            } catch (error) {
                throw error;
            } finally {
                commit("SET_LOADING", false);
            }
        },
        async getImageSignature({ commit }) {
            commit("SET_LOADING", true);

            // try {
            //     let resp = await this.$axios.get(`${URL_SIGNATURE}/get-image-signature`);
            //
            //     return resp.data;
            // } catch (error) {
            //     throw error;
            // } finally {
            //     commit("SET_LOADING", false);
            // }
        },
        async saveImageSignature({ commit }, { params }) {
            commit("SET_LOADING", true);

            try {
                let resp = await this.$axios.post(
                    `${URL_SIGNATURE}/save-image-signature`,
                    params,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );

                return resp.data;
            } catch (error) {
                throw error;
            } finally {
                commit("SET_LOADING", false);
            }
        },
        async deleteImageSignature({ commit }, path) {
            commit("SET_LOADING", true);

            try {
                let resp = await this.$axios.delete(`${URL_SIGNATURE}/delete-image-signature`, {
                    data: {
                        path: path
                    }
                });

                return resp.data;
            } catch (error) {
                throw error;
            } finally {
                commit("SET_LOADING", false);
            }
        },
    }
};
