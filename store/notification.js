import moment from "moment";

const URL = "/notification";

export const state = () => ({
  count: 0,
  notifUnread: null,
  notifSubmitStatus: null
});

export const mutations = {
  SET_COUNT(state, data) {
    state.count = data;
  },
  SET_NOTIF_UNREAD(state, data) {
    state.notifUnread = data;
  },
  SET_STATUS_SUBMIT(state, data) {
    state.notifSubmitStatus = data;
  }
};

export const getters = {};

export const actions = {
  async getCount({ commit }, params) {
    const { data } = await this.$axios.post(URL + "/unread");
    commit("SET_COUNT", data.count);
  },
  async getNotifUnread({ commit }) {
    const {
      data: { data }
    } = await this.$axios.get(URL, { params: { is_read: 0 } });
    commit("SET_NOTIF_UNREAD", data);
  },

  async changeStatusNotif({ commit }, payload) {
    try {
      await this.$axios.put(`${URL}/batch-update/${payload.ref_id}`, payload);
      commit("SET_STATUS_SUBMIT", true);
    } catch (error) {
      console.error(error);
      commit("SET_STATUS_SUBMIT", false);
    }
  }
};
