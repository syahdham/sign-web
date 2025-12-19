export default {
    namespaced: true,
    state: {
        accounts: JSON.parse(localStorage.getItem("accounts")) || [],
        selectedAccount: JSON.parse(localStorage.getItem("selectedAccount")) || {}
    },
    mutations: {
        SetAccounts(state, data) {
            localStorage.setItem("auth._token.local", `Bearer ${data.token}`);
            state.accounts = JSON.parse(localStorage.getItem("accounts")) || [];
            state.accounts.forEach((data, index) => {
                if (data.is_active) {
                    data.is_active = false;
                }
            });
            data.is_active = true;
            state.accounts.push(data);
            localStorage.setItem("accounts", JSON.stringify(state.accounts));
            localStorage.setItem("selectedAccount", JSON.stringify(data));
            localStorage.removeItem("assigments:");
        },
        SwitchAccount(state, data) {
            localStorage.setItem("auth._token.local", `Bearer ${data.token}`);
            state.accounts = JSON.parse(localStorage.getItem("accounts"));
            const index = state.accounts
                .map(function (item) {
                    return item.token;
                })
                .indexOf(data.token);
            state.accounts.forEach((data, index) => {
                if (data.is_active) {
                    data.is_active = false;
                }
            });
            state.accounts[index].is_active = true;
            localStorage.setItem("accounts", JSON.stringify(state.accounts));
            localStorage.setItem("selectedAccount", JSON.stringify(data));
            localStorage.removeItem("assigments:");
        },
        DeleteAccount(state, data) {
            const index = state.accounts
                .map(function (item) {
                    return item.token;
                })
                .indexOf(data.token);
            state.accounts.splice(index, 1);
            localStorage.setItem("accounts", JSON.stringify(state.accounts));
            localStorage.removeItem("assigments:");
        },
        Logout(state) {
            const activeToken = localStorage.getItem("auth._token.local");
            localStorage.removeItem("auth._token.local");
            console.log("state.accounts.length", state.accounts);
            if (state.accounts.length == 1) {
                localStorage.clear();
            } else if (state.accounts.length > 1) {
                const index = state.accounts
                    .map(function (item) {
                        return item.token;
                    })
                    .indexOf(activeToken);
                state.accounts.splice(index, 1);
                state.accounts.forEach((data, index) => {
                    if (data.is_active) {
                        data.is_active = false;
                    }
                });
                state.accounts[0].is_active = true;
                localStorage.setItem("auth._token.local",`Bearer ${state.accounts[0].token}`);
                localStorage.setItem("accounts", JSON.stringify(state.accounts));
                localStorage.setItem("selectedAccount",JSON.stringify(state.accounts[0]));
                localStorage.removeItem("assigments:");
                localStorage.removeItem("passwordP12");
                localStorage.removeItem("p12_file");
                localStorage.removeItem("defaultSignature");
                localStorage.removeItem("defaultSignatureType");
                localStorage.removeItem("defaultSignatureActive");
                localStorage.removeItem("auth.initial");
                localStorage.removeItem("stamp");
                localStorage.removeItem("stamp2");
                localStorage.removeItem("stamp3");
                localStorage.removeItem("stamp4");
                localStorage.removeItem("barcode_stamp");
                localStorage.removeItem("barcode_stamp2");
                localStorage.removeItem("barcode_stamp3");
                localStorage.removeItem("barcode_stamp4");
            }
        },
        updateSelectedAccount(state) {
            state.selectedAccount = JSON.parse(
                localStorage.getItem("selectedAccount")
            );
        },
        updateAccounts(state) {
            state.accounts = JSON.parse(localStorage.getItem("accounts"));
        }
    },
    actions: {
        async login({ commit }, payload) {
            try {
                const { data: { data } } = await this.$axios.post("/login", payload);
                commit("SetAccounts", data);
            } catch (e) {
                return Promise.reject(e.response);
            }
        },
        async switchAccount({ commit }, data) {
            try {
                commit("SwitchAccount", data);
            } catch (e) {
                // throw new Error(e.response)
                return Promise.reject(e);
            }
        },
        async deleteAccount({ commit }, data) {
            try {
                commit("DeleteAccount", data);
            } catch (e) {
                // throw new Error(e.response)
                return Promise.reject(e);
            }
        },
        async logout({ commit }) {
            try {
                // const resp = await this.$axios.post("/logout");
                commit("Logout");
            } catch (e) {
                // throw new Error(e.response)
                return Promise.reject(e);
            }
        },
        async submitOtp({ commit }, payload) {
            try {
                const resp = await this.$axios.post("/forgotPassword", payload);
                return resp;
            } catch (e) {
                return Promise.reject(e);
            }
        },
        async forgotPasswordValidation({ commit }, payload) {
            try {
                const resp = await this.$axios.post(
                    "/forgotPasswordValidation",
                    payload
                );
                return resp;
            } catch (e) {
                return Promise.reject(e);
            }
        },
        async updatingAccountSelected({ commit }) {
            commit("updateSelectedAccount");
            commit("updateAccounts");
        }
    }
};
