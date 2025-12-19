import { base64ToFile } from "@/others/helpers";

const URL = '/document';

const mapFormData = (params, currentPdf = "") => {
    let formData = new FormData();

    Object.keys(params).forEach(key => {
        if (key === "approvers") return;
        let value = params[key];

        if (key === "pdf_file") {
            if (params[key] !== currentPdf)
                value = base64ToFile(params[key], `${params["title"]}.pdf`);
        }
        formData.append(key, value);
    });

    for (let i = 0; i < params.approvers.length; i++) {
        console.log(params.approvers);
        let approved = _.pick(params.approvers[i], [
            "id",
            "profile_id",
            "order",
            "multiple_sign",
            "show_signature",
            "is_signer",
            "is_viewer_only",
            "description",
            "name",
            "email",
            "phone_number"
        ]);

        Object.keys(approved).forEach(item => {
            if (item == "description") {
                let description = approved[item];
                for (let index = 0; index < description.length; index++) {
                    let keyDescription = _.pick(description[index], [
                        "width_paper",
                        "height_paper",
                        "width",
                        "height",
                        "x_axis",
                        "y_axis",
                        "ratio",
                        "ratio_y",
                        "page"
                    ]);
                    Object.keys(keyDescription).forEach(key => {
                        formData.append(
                            `approvers[${i}][${item}][${index}][${key}]`,
                            keyDescription[key]
                        );
                    });
                }
            } else {
                formData.append(`approvers[${i}][${item}]`, approved[item]);
            }
        });
    }

    return formData;
};

const defaultPagination = {
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0,
};

export default {
    namespaced: true,
    state: {
        activeTab: localStorage.getItem("document.active-tab") || "action_required",
        signPosition: {},
        statusSubmit: false,
        listDocument: [],
        pagination: {
            current_page: 1,
            last_page: 1,
            per_page: 10,
            total: 0,
        },
        documentInfo: null,
        documentHistory: null
    },
    mutations: {
        SET_ACTIVE_TAB(state, data) {
            localStorage.setItem("document.active-tab", data);
            state.listDocument = [];
            state.pagination = defaultPagination;

            state.activeTab = data;
        },
        SET_SIGN_POSITION(state, data) {
            state.signPosition = data;
            console.log("Sign position set:", data);
        },
        SET_STATUS_SUBMIT(state, data) {
            state.statusSubmit = data;
        },
        SET_LIST_DOCUMENT(state, data) {
            state.listDocument = data;
        },
        SET_LIST_DOCUMENT_PAGINATION(state, data) {
            state.pagination = data;
        },
        SET_DOCUMENT_INFO(state, data) {
            state.documentInfo = data;
        },
        SET_DOCUMENT_HISTORY(state, data) {
            console.log(data);
            state.documentHistory = data;
        }
    },
    actions: {
        setActiveTab({ commit }, tab) {
            try {
                commit("SET_ACTIVE_TAB", tab);
            } catch (e) {
                return Promise.reject(e.response);
            }
        },
        async signPosition({ commit }, params) {
            try {
                commit("SET_SIGN_POSITION", params);
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        },
        async createDocument({ commit }, params) {
            let formData = mapFormData(params);
            try {
                await this.$axios.post(`${URL}/sign-request`, formData);
                commit("SET_STATUS_SUBMIT", true);
            } catch (e) {
                console.warn(e);
                commit("SET_STATUS_SUBMIT", false);
            }
        },
        async getDocumentList({ commit }, params) {
            try {
                const { data } = await this.$axios.get(`${URL}/get-list`, { params });
                let response = data.data;

                let pagination = {
                    'current_page': response.current_page,
                    'last_page': response.last_page,
                    'per_page': response.per_page,
                    'total': response.total,
                };

                commit("SET_LIST_DOCUMENT", response.data);
                commit("SET_LIST_DOCUMENT_PAGINATION", pagination)
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        },
        async getDocumentInfo({ commit }, params) {
            try {
                const { data } = await this.$axios.get(`${URL}/get-document-info`, { params });
                commit('SET_DOCUMENT_INFO', data.data);
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        },
        async getDocumentHistory({ commit }, id) {
            try {
                const { data } = await this.$axios.get(`${URL}/get-document-history/` + id);
                commit('SET_DOCUMENT_HISTORY', data.data);
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        },
        async approveDocument({ commit }, { id, params }) {
            try {
                let formData = new FormData();

                Object.keys(params).forEach(key => {
                    formData.append(key, params[key]);
                });

                return Promise.resolve(
                    this.$axios.post(`${URL}/${id}/sign-document`, formData)
                );
            } catch (e) {
                return Promise.reject(e);
            }
        },
        async archiveDocument({ commit }, { id }) {
            try {
                return Promise.resolve(
                    this.$axios.post(`${URL}/${id}/archive`)
                );
            } catch (e) {
                return Promise.reject(e);
            }
        },
        async downloadDocument({ commit }, { id, selected }) {
            try {
                const response = await this.$axios.get(`${URL}/${id}/download`, {
                    params: { selected },
                    responseType: 'blob'
                });

                const contentType = response.headers['content-type'] || 'application/octet-stream';
                const blob = new Blob([response.data], { type: contentType });
                const url = window.URL.createObjectURL(blob);

                const contentDisposition = response.headers['content-disposition'];
                let filename = 'document';
                if (contentDisposition) {
                    const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
                    if (filenameMatch) {
                        filename = filenameMatch[1].replace(/['"]/g, '');
                    }
                } else {
                    const extension = contentType.includes('zip') ? 'zip' : 'pdf';
                    if (selected.auditTrail && !selected.signedDocument) {
                        filename = `${id}_audit-trail.${extension}`;
                    } else {
                        filename = `${id}_signed.${extension}`;
                    }
                }

                const link = document.createElement('a');
                link.href = url;
                link.download = filename;
                document.body.appendChild(link);
                link.click();

                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            } catch (e) {
                console.warn(e);
                return Promise.reject(e);
            }
        }
    }
};
