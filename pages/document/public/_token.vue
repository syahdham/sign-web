<template>
  <div class="grid">
    <section class="page-header" ref="pageHeader">
      <vs-row type="flex" align="center" style="padding-bottom: 30px;">
        <vs-col type="flex" w="4" sm="12" xs="12" justify="flex-start" style="align-items: flex-end;">
          <div id="title-page" name="title-page">
            <h2>Public Dokumen</h2>
          </div>
        </vs-col>
        <vs-col type="flex" w="4" sm="12" xs="12" justify="flex-start" style="align-items: flex-end;">
          <h2 class=" vs-select__message--danger">
            {{publicDocument.title}}
          </h2>
        </vs-col>
        <vs-col type="flex" lg="4" md="4" sm="12" xs="12" justify="flex-end">
          <vs-button class="p-0 btn-responsive" @click="readFile" v-if="file">
            <i class="fa fa-files-o mr-2"></i> Pilih Halaman
          </vs-button>

          <!-- <vs-button class="p-0" @click.prevent="handleEmpty">
            <i class="fa fa-cloud-upload mr-2"></i> Pilih Dokumen
          </vs-button> -->
        </vs-col>
        <vs-col type="flex" sm="12" xs="12" justify="flex-end" class="top-panel" v-if="signature">
          <vs-button class="p-0 btn-responsive" @click="onSubmit" success border> 
            <i class="fa fa-paper-plane-o mr-2"></i> KIRIM
          </vs-button>
        </vs-col>
      </vs-row>
    </section>

    <section class="page-content">
      <!-- <vs-row v-if="!file" type="flex" justify="center" align="center" style="height: 50vh; max-height: 100%; flex-flow: column;">
        <empty-document :action="handleEmpty" title="Silahkan Pilih Dokumen Terlebih Dahulu"></empty-document>
      </vs-row> -->

      <vs-row >
        <div class="vs-card-content type-3 p-2 content-document" >
          <div class="vs-card assign-doc" style="cursor: unset;">
            <div class="vs-card__text" style="width: 100%; position:relative">
              <moveable
                v-if="signature"
                class="moveable"
                ref="signMoveable"
                v-bind="moveable"
                @drag="handleDrag"
                @resize="handleResize"
                @scale="handleScale"
                @rotate="handleRotate"
                @warp="handleWarp"
                @pinch="handlePinch"
              >
                <div class="sign" ref="sign">
                  <img :src="signature" />
                </div>
              </moveable>
              <pdf :src="publicDocument.url" :page="selectedPage" ref="pdfDoc" style="width: 100%;"></pdf>
              <!-- <canvas ref="sampleCanvas" style="width: 100%; height: 1200px; background-color: rgb(218 217 204)"></canvas> -->
            </div>
          </div>
        </div>

        <div class="vs-card-content type-3 p-2 content-sign" >
          <div class="vs-card" style="flex-direction: column;">
            <div class="vs-card__title pl-3">
              <h3>Kolom tanda tangan</h3>
            </div>
            <div class="vs-card__text vs-row" style="justify-content: center;">
              <vue-signature-pad class="signature-pad" width="300px" height="200px" ref="signaturePad" />

              <!-- <div class="signature-action pt-2">
                <vs-button @click="clearPad" border danger class="p-0 vs-col--w-4">Hapus</vs-button>
                <vs-button @click="submitAction" color="" class="p-0 vs-col--w-4">Simpan</vs-button>
              </div> -->
              <vs-row type="flex" align="center" class="mt-3 signature-action">
                <vs-col type="flex" justify="flex-start" lg="6" sm="12">
                  <vs-button @click="clearPad" border danger class="p-0 btn-action">Hapus</vs-button>
                </vs-col>
                <vs-col type="flex" justify="flex-start" lg="6" sm="12">
                  <vs-button color="" class="p-0 btn-action" @click="submitAction()" >Simpan</vs-button>
                </vs-col>
              </vs-row>
              <div class="form-captcha">
                <div class="row-captcha">
                  <!-- <div class="label-captcha">
                    <h3 class="mx-auto mb-2">Captcha</h3>
                  </div> -->
                  <!-- <my-captcha :callSuccess="captchaOk" color="blue" resolve="text"></my-captcha> -->
                  <recaptcha />
                </div>
              </div>
              <vs-row type="flex" align="center" class="mt-2 signature-action" v-if="signature">
                <vs-col type="flex" justify="flex-start" lg="12" sm="12">
                  <vs-button @click="onSubmit" border success class="p-0 btn-action">
                    <i class="fa fa-paper-plane-o mr-2"></i> KIRIM
                  </vs-button>
                </vs-col>
              </vs-row>


            </div>
          </div>
        </div>
        
      </vs-row>
    </section>

    <fieldset style="display: none;">
      <input @change="onChangeFileEmpty" type="file" ref="emptyDoc" accept="application/pdf">
    </fieldset>

    <vs-dialog overflow-hidden scroll prevent-close v-model="isOpenSignDialog">
      <template #header>
        <h3>Pilih Halaman</h3>
      </template>
      <div class="dialog-panel" ref="dialogDoc">
        <div class="panel" v-for="i in filePages" :key="i">
          <div @click.prevent="selectPage(i)" class="panel-content">
            <pdf :src="publicDocument.url" :page="i"></pdf>
          </div>
        </div>
      </div>
    </vs-dialog>

    <!-- <vs-dialog overflow-hidden scroll prevent-close v-model="isOpenDialog">
      <template #header>
        <h3>Masukan Email</h3>
      </template>
      <div class="dialog-panel" ref="dialogDoc">
        <vs-input
          autocomplete="off"
          v-model="email"
          placeholder="Alamat Email"
          ref="emailInput"
          style="width: 90%;"
        />
      </div>
      <div class="dialog-panel mt-3" ref="dialogDoc">
        <vs-button @click="checkEmail" color="" class="p-0 vs-col--w-4">
          Submit
        </vs-button>
      </div>
    </vs-dialog> -->
     <vs-dialog width="400px" overflow-hidden scroll prevent-close not-close blur v-model="isOpenDialog">
      <template #header>
        <h3>Masukan Email dan Kode Akses</h3>
      </template>
      <div class="dialog-panel" ref="dialogDoc">
        <vs-input
          autocomplete="off"
          v-model="email"
          placeholder="Alamat Email"
          ref="emailInput"
          style="width: 90%; margin-bottom:20px"
        />
        <vs-input
          autocomplete="off"
          v-model="tokenAccess"
          placeholder="Kode"
          ref="codeInput"
          style="width: 90%; margin-bottom:20px"
        />
        <span class="alert-code" v-if="showAlertCode">Email atau kode akses tidak sesuai</span>
      </div>
      <div class="dialog-panel mt-3" ref="dialogDoc">
        <vs-button @click="checkTokenAccess" color="" class="p-0 vs-col--w-4">
          Check
        </vs-button>
      </div>
    </vs-dialog>

    <!-- <div class="assign-footer" v-if="signature">
      <div class="footer-action fixed">
        <vs-button @click="saveSignature" border success class="p-1 vs-col--w-1">
          <i class="fa fa-paper-plane-o mr-2"></i> KIRIM
        </vs-button>
      </div>
    </div> -->

    <vs-dialog overflow-hidden scroll prevent-close v-model="isSuccess">
      <template #header>
        <h3></h3>
      </template>
      <div class="dialog-panel" ref="dialogDoc">
        <span>Terimakasih telah menandatangani dokumen.</span>
      </div>
      <div class="dialog-panel mt-3" ref="dialogDoc">
        <vs-button @click="redirectSuccessSign" color="" class="p-0 vs-col--w-4">
          Lihat dokumen
        </vs-button>
      </div>
    </vs-dialog>
  </div>
</template>

<script>
import { mapState } from "vuex";
import { base64ToFile, storageWithExpire } from "@/others/helpers";
import { saveAs } from 'file-saver'
import Moveable from "vue-moveable";
import pdf from 'vue-pdf'

const ASSIGNMENT_KEY = 'assign:document'
const ASSET_PEN = require('~/assets/icons/pencil.svg')
const COPY_RIGHT = 'SIGNED WITH ONEGASIGN APPS'
const COPY_RIGHT_LOC = 'Bandung'
export default {
  auth: false,
  layout: "public",
  components: {
    Moveable,
    pdf,
  },
  computed: {
    ...mapState('document-public', [
      'publicDocument'
    ])
  },
  data(){
    return {
      paperSize: {
        width: 595,
        height: 842,
      },
      assetPen: ASSET_PEN,
      cert: null,
      certKey: null,
      docName: '',
      file: undefined,
      filePages: undefined,
      isLoadingPdf: false,
      isOpenDialog: false,
      paper_top:0,
      moveable: {
        draggable: true,
        throttleDrag: 1,
        resizable: false,
        throttleResize: 1,
        keepRatio: false,
        scalable: true,
        throttleScale: 0.01,
        rotatable: true,
        throttleRotate: 0.2,
        pinchable: true,
        origin: false
      },
      previewOffset: {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
      },
      ratio: 1,
      ratioY: 1,
      selectedPage: 1,
      signCoordinate: {
        xAxis: 0,
        yAxis: 0,
        x: 0,
        y: 0,
        width: 0,
        height: 0,
      },
      paramPost: {

      },
      signature: null,
      src: '',
      email: '',
      isApprover: false,
      isOpenSignDialog: false,
      approverInfo: [],
      validSign: false,
      tokenAccess: '',
      showAlertCode: false,
      isSuccess: false,
      urlResult: "",
      btndis: true,
      captchaResult: false,
    }
  },
  fetch() {
    const loading = this.$vs.loading({
      text: 'Loading...'
    })
    this.$store.dispatch('document-public/getDetail', {
      publicToken: this.$route.params.token
    }).then(()=>{
      loading.close()
    }).catch(()=>{
      loading.close()
    })
  },
  mounted() {
    // this.readFile()
    this.paper_top = this.$refs.pageHeader.clientHeight+30+15+8
  },
  methods:{
    clearPad() {
      this.$refs.signaturePad.clearSignature()
    },
    /* --- Start moveable handler --- */
    handleDrag(ev) {
      const sign  = this.$refs.signMoveable.getRect()
      const paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect()
      // const paper = this.$refs.sampleCanvas.getBoundingClientRect()
      var that = this
      // this.$refs.pdfDoc.pdf.forEachPage(function(page) {
      //         if (page._pageIndex + 1 == that.selectedPage) {
      //           that.paperSize = {
      //             width: page._pageInfo.view[2],
      //             height: page._pageInfo.view[3],
      //           }
      //         }
      //       });
      this.setCoordinate(paper, sign)

      let { target, transform } = ev
      target.style.transform = transform;

      /*let signRef = this.$refs.sign.getBoundingClientRect();
      let { target, transform, clientX, clientY } = ev
      target.style.transform = transform;
      let pdfPreview = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect()
      this.signCoordinate.x = signRef.x - this.previewOffset.x + window.scrollX
      this.signCoordinate.y = signRef.y - this.previewOffset.y + window.scrollY
      this.signCoordinate.width = signRef.width
      this.signCoordinate.height = signRef.height
      this.signCoordinate.xAxis = this.signCoordinate.x
      this.signCoordinate.yAxis = pdfPreview.height - (this.signCoordinate.y + this.signCoordinate.height)
      this.ratio =  72 / 111.5;
      this.ratioY =  72 / 111.5;*/

    },
    handleResize({ target, width, height, delta }) {
      delta[0] && (target.style.width = `${width}px`);
      delta[1] && (target.style.height = `${height}px`);
    },
    handleScale({ target, transform, scale }) {
      target.style.transform = transform;
    },
    handleRotate({ target, dist, transform }) {
      target.style.transform = transform;
    },
    handleWarp({ target, transform }) {
      target.style.transform = transform;
    },
    handlePinch({ target }) {
    },
    /* --- End moveable handler --- */
    handleEmpty() {
      this.$refs.emptyDoc.click()
    },
    setCoordinate(paper, el) {
      this.signCoordinate.width = el.width
      this.signCoordinate.height = el.height
      this.signCoordinate.xAxis = el.left  - paper.left
      this.signCoordinate.yAxis = (paper.height + this.paper_top) - (el.height + el.top)
      this.ratio =    (paper.width / this.paperSize.width) * 1
      this.ratioY =   (paper.height / this.paperSize.height ) * 1
      // this.ratioY =   (paper.height / this.paperSize.height ) * 0.975
      this.paramPost  = {
        scrollY: window.scrollY,
        paper_width: paper.width,
        paper_height: paper.height,
        paper_top: this.paper_top,
        sign_width: el.width,
        sign_height: el.height,
        sign_top: el.top,
        x_axis: this.signCoordinate.xAxis,
        y_axis: this.signCoordinate.yAxis,
        ratio: this.ratio,
        ratioY: this.ratioY
      }
      //  this.ratioY =  this.ratio
    },
    submitAction(){
      const { isEmpty, data } = this.$refs.signaturePad.saveSignature()
      this.signature = data
      this.$refs.signaturePad.clearSignature()
      location.href = "#title-page";
      this.$nextTick(() => {
        let sign  = this.$refs.signMoveable.getRect()
        let paper = this.$refs.pdfDoc.$refs.canvas.getBoundingClientRect()
        this.setCoordinate(paper, sign)
      })
    },
    async readFile(e, isOpen = true) {
      const DOC_FILE = storageWithExpire.get(ASSIGNMENT_KEY) || {}
      const file = await fetch(this.publicDocument.url).then(r => r.blob());

      if (typeof file !== 'undefined' && file !== '') {
        await this.handleFile(file, false, isOpen)
      } else if (DOC_FILE.file) {
        this.src = pdf.createLoadingTask(DOC_FILE.file)
        this.file = base64ToFile(DOC_FILE.file, DOC_FILE.fileName)
        this.docName = DOC_FILE.fileName
        await this.loadPDF(isOpen)
      }
    },
    async handleFile(file, isSave = false, isOpen = true) {
      const reader = new FileReader()
      reader.readAsDataURL(file)

      reader.onload = async () => {
        if (isSave) {
          storageWithExpire.set(ASSIGNMENT_KEY, {
            file: reader.result,
            fileName: file.name
          })
        }

        this.docName = file.name || ''
        this.src = pdf.createLoadingTask(reader.result)
        this.file = file
        this.isOpenSignDialog = false
        await this.loadPDF(isOpen)
      }
    },
    async loadPDF(isOpen = true) {
      const loading = this.$vs.loading({
        target: this.$refs.dialogDoc,
      })

      await this.$nextTick(async () => {
        let pdf = await this.src.promise
        this.filePages = pdf.numPages

        this.isOpenDialog = isOpen
        loading.close()
        this.$refs.emptyDoc.value = ''
      })
    },
    async onChangeFileEmpty(e) {
      const file = e.target.files[0]
      this.selectedPage = 1
      await this.handleFile(file, true)
    },
    selectPage(page) {
      this.selectedPage = page
      this.readFile(null, false)
    },
    checkEmail() {
      if(this.isApprover) {
        this.isOpenDialog = false
        this.isOpenSignDialog = true
        this.$toast.success('Dipersilahkan untuk tanda tangan dokumen.', {
          duration: 5000
        })
      }else{
        this.$toast.error('Email tidak tepat.', {
          duration: 5000
        })
      }
    },
    checkTokenAccess() {
      this.validSign = (this.tokenAccess == this.publicDocument.token) && (this.isApprover)
      if(this.validSign) {
        this.showAlertCode = false
        this.isOpenDialog = false
        this.isOpenSignDialog = true
        this.$toast.success('Harap tanda tangan pada kolom yang telah disediakan.', {
          duration: 5000
        })
      }else{
        this.showAlertCode = true
        // this.$toast.error('Kode tidak tepat.', {
        //   duration: 5000
        // })
      }
    },
    async saveSignature() {

      if(this.publicDocument.status == 1){
        this.$toast.warning('Dokumen telah selesai ditandatangani.', {
          duration: 5000
        })
        return false
      }else{
        if(this.publicDocument.is_closed){
          this.$toast.warning('Dokumen telah ditutup oleh pengaju.', {
            duration: 5000
          })
          return false
        }
      }

      const loading = this.$vs.loading({
        text: 'Loading...'
      })

      let params = {
        width: this.signCoordinate.width / this.ratio,
        height: this.signCoordinate.height / this.ratio,
        x_axis: this.signCoordinate.xAxis / this.ratio,
        y_axis: this.signCoordinate.yAxis / this.ratioY,
        ratio: this.ratio,
        ratioY: this.ratioY,
        /*width:194.50000000000003,
        height:129.66666666666669,
        x_axis:366.1786666666667,
        y_axis:230.67733333333328,*/

        page: this.selectedPage,
        note: COPY_RIGHT,
        signature_stamp: base64ToFile(this.signature, 'signature.png'),
        // pdf_file: this.file,
        pdf_file: this.publicDocument.url,
        location: COPY_RIGHT_LOC,
        email: this.email
      }

      if (this.cert && this.certKey) {
        params = {...params,
          p12_file: base64ToFile(this.cert, 'cert.png'),
          p12_password: this.certKey
        }
      }
      
      await this.$store.dispatch('document/approveDocumentPublic', { params, id: this.$route.params.token })
      .then(resp => {
        loading.close()
        this.urlResult = resp.data.data.url 
        this.isSuccess = true
      }).catch(err => {
        console.error(err)
        loading.close()
        this.$toast.error('Terjadi kesalahan pada server.', {
          duration: 5000
        })
      })
    },
    redirectSuccessSign(){
      this.isSuccess = false
      // redirect
      window.open(this.urlResult, '_blank')
      this.$router.replace({path: '/'})
    },
    captchaOk () {
      this.captchaResult = true
    },
    captchaBtn () {
     this.btndis = false
    },
    clicked () {
      alert('button active.!')
    },
    async onSubmit() {
      try {
        const token = await this.$recaptcha.getResponse()
        if(token){
          this.saveSignature()
        }
        
        await this.$recaptcha.reset()
      } catch (error) {
        console.error('Login error:', error)
        this.$toast.error('Harap centang captcha', {
          duration: 5000
        })
      }
    },
  },
  watch: {
    publicDocument(newState) {
      this.readFile()
    },
    email(newState) {
      this.showAlertCode = false
      const email = this.publicDocument.approvers.filter(approver => approver.user.user_detail.email === newState)
      if(email.length > 0) {
        this.isApprover = true
        this.approverInfo = email[0].info
      }
    }
  }
}
</script>

<style scoped>
  .vs-dialog .vs-dialog--scroll {
    background: #ebebeb;
  }

 .vs-card-content.type-3 .assign-doc:hover {
    transform: none;
  }

  .dialog-panel {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    justify-content: space-evenly;
    align-items: flex-start;
  }

  .panel {
    display: flex;
    justify-content: center;
    align-items: center;
    width: calc(30% - 1em);
    border: 1px solid #1e1e1e;
    margin: 1em;
    border-radius: 10px;
    cursor: pointer;
  }

  .panel-content {
    padding: 1em;
  }

  .signature-pad {
    width: 300px;
    height: 200px;
    border: 1px solid #1e1e1e;
  }

  /* .signature-action {
    display: flex;
    justify-content: space-between;
    width: 100%;
  } */

  .signature-action {
    justify-content: space-between;
    margin: 0 auto;
    width: 300px;
  }
  .btn-action {
    width: 100%;
  }

  @media (max-width: 425px){

    .signature-action {
      justify-content: space-between;
      width: 100%;
      margin: 0 auto;
    }
  }

  .moveable {
    z-index: 100;
    position: absolute;
    width: 75px;
    height: 50px;
  }
  .moveable .sign {
    width: 75px;
    height: 50px;
    background-color: rgba(255, 0, 0, 0.2);
  }

  .moveable .sign img {
    width: 100%;
  }

  .footer-action {
    width: 100%;
    bottom: 5%;
    left: 88%;
  }

  .assign-footer-info {
    display: none;
    width: 400px;
    height: 200px;
    bottom: 40px;
    right: 37px;
    background-color: white;
    z-index: 9999999;
    position: fixed;
    border-radius: 10px;
    box-shadow: 0px 5px 20px 0px rgba(0, 0, 0, var(--vs-shadow-opacity));
  }
  .alert-code{
    color:red;
    display: inline;
  }

  .content-document{
    width: 70%;
  }
  .content-sign{
    width: 30%;
  }
  @media (max-width: 768px) {
    .content-document{
      width: 100%;
    }
    .content-sign{
      width: 100%;
    }
  }
  .top-panel{
    display:none !important;
  }
  @media (max-width:425px){
    .top-panel{
      display:flex !important;
    }
    .btn-responsive{
      width: 100%;
    }
  }

  .form-captcha {
    margin: 10px;
  }
  .row-captcha {
    margin: 10px;
  }
  .label-captcha{
    display: flex; 
    justify-content: center; 
    flex-direction: column;
  }
  .button-captcha {
    margin-top: 5px;
    background-color: #1D9D74;
    border: 1px solid transparent;
    border-radius: 3px;
    border-color: #dbdbdb;
    text-align: center;
    font-size: 1em;
    height: 2.25em;
    line-height: 1.5;
    color: white;
    cursor: pointer;
    padding-bottom: calc(0.375em - 1px);
    padding-left: calc(0.625em - 1px);
    padding-right: calc(0.625em - 1px);
    padding-top: calc(0.375em - 1px);
  }
  .button-captcha[disabled] {
    cursor: not-allowed;
    opacity: 0.6;
  }  

</style>