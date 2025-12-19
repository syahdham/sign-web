<template>
  <section>
    <div v-for="(item, index) in information" :key="index">
      <vs-row class="p-2">
        <vs-col w="3">
          <strong>Signature Field</strong>
        </vs-col>
        <vs-col w="9">
          {{ item.signature_field }}
        </vs-col>
      </vs-row>

      <vs-row class="p-2">
        <vs-col w="3">
          <strong>Reason</strong>
        </vs-col>
        <vs-col w="9">
          {{ item.reason }}
        </vs-col>
      </vs-row>

      <vs-row class="p-2">
        <vs-col w="3">
          <strong>Date</strong>
        </vs-col>
        <vs-col w="9">
          {{ item.date }}
        </vs-col>
      </vs-row>

      <vs-row class="p-2">
        <vs-col w="3">
          <strong>Validity</strong>
        </vs-col>
        <vs-col w="9">
          {{ item.detail.validity }}
        </vs-col>
      </vs-row>

      <vs-row class="p-2">
        <vs-col w="3">
          <strong>Subject</strong>
        </vs-col>
        <vs-col w="9">
          {{ item.detail.subject }}
        </vs-col>
      </vs-row>

      <vs-row class="p-2">
        <vs-col w="3">
          <strong>Issuer</strong>
        </vs-col>
        <vs-col w="9">
          {{ item.detail.issuer }}
        </vs-col>
      </vs-row>

      <vs-row class="p-2">
        <vs-col w="3">
          <strong>Public Key</strong>
        </vs-col>
        <vs-col w="9">
          {{ item.detail.public_key }}
        </vs-col>
      </vs-row>
    </div>
  </section>
</template>

<script>
export default {
  name: 'information-document',
  props: {
    information: {
      type: Array,
      require: true
    }
  }
}
</script>

<style scoped>

</style>
