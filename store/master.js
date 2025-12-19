import { storageWithExpire } from "@/others/helpers";

const URL = '/master';

export default {
  namespaced: true,
  state: {
    assignments: [],
    cities: [],
    pds: [],
    instanceList: [],
    subInstanceList: [],
    unitList: [],
    subUnitList: [],
  },
  mutations: {
    SET_ASSIGNMENTS(state, data) {
      state.assignments = data;
    },
    SET_CITIES(state, data) {
      state.cities = data;
    },
    SET_PDs(state, data) {
      state.pds = data;
    },
    SET_INSTANCE_LIST(state, data) {
      state.instanceList = data;
    },
    SET_SUB_INSTANCE_LIST(state, data) {
      state.subInstanceList = data;
    },
    SET_UNIT_LIST(state, data) {
      state.unitList = data;
    },
    SET_SUB_UNIT_LIST(state, data) {
      state.subUnitList = data;
    },
  },
  getters: {
    assignments: state => state.assignments,
    cities: state => state.cities,
    pds: state => state.pds,
  },
  actions: {
    async fetchAssignments({ commit }, params) {
      const { search } = params;
      const key = `assignments:${search}`;

      const assignmentsKey = {};

      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key.startsWith('assignments:')) {
          assignmentsKey[key] = JSON.parse(localStorage.getItem(key));
          localStorage.removeItem(key);
        }
      }

      let results = storageWithExpire.get(key);
      try {
        if (results !== null) {
          results = JSON.parse(results);
        } else {
          const { data } = await this.$axios.get(`${URL}/user-signer`, { params });
          storageWithExpire.set(key, JSON.stringify(data.data));
          results = data.data;
        }
        commit('SET_ASSIGNMENTS', results);
      } catch (e) {
        console.warn(e);
      }
    },
    async fetchCities({ commit }, params) {
      const { search } = params;
      const key = `cities:${search}`;

      let results = storageWithExpire.get(key);

      try {
        if (results !== null) {
          results = JSON.parse(results);
        } else {
          const { data } = await this.$axios.get(`${URL}/kota`, { params });
          storageWithExpire.set(key, JSON.stringify(data.data));
          results = data.data;
        }
        commit('SET_CITIES', results);
      } catch (e) {
        console.warn(e);
      }
    },
    async fetchPd({ commit }) {
      try {
        const { data: { data } } = await this.$axios.get(`${URL}/type_pd`);
        commit('SET_PDs', data);
      } catch (e) {
        console.warn(e);
      }
    },
    async getInstanceList({ commit }, params) {
      try {
        const { data: { data } } = await this.$axios.get('/searchInstance');
        commit('SET_INSTANCE_LIST', data);
      } catch (e) {
        return Promise.reject(e);
      }
    },
    async getSubInstanceList({ commit }, params) {
      try {
        const { data: { data } } = await this.$axios.get('/searchSubInstance', { params });
        commit('SET_SUB_INSTANCE_LIST', data);
      } catch (e) {
        return Promise.reject(e);
      }
    },
    async getUnitList({ commit }, params) {
      try {
        const { data: { data } } = await this.$axios.get('/searchUnit', { params });
        commit('SET_UNIT_LIST', data);
      } catch (e) {
        return Promise.reject(e);
      }
    },
    async getSubUnitList({ commit }, params) {
      try {
        const { data: { data } } = await this.$axios.get('/searchSubUnit', { params });
        commit('SET_SUB_UNIT_LIST', data);
      } catch (e) {
        return Promise.reject(e);
      }
    },
  }
};
