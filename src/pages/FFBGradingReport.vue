<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        FFB Grading Report
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncFfbSectionData()"
        />
      </h4>
    </div>

    <div style="margin-bottom: 50px;">
    <q-item-section class="text-dark absolute-top-right q-mt-xl q-ml-xl">
                          <q-btn
                            icon="las la-eye"
                            flat
                            size="md"
                            color="accent"
                            @click="showDocument()"
                          >
                            <q-tooltip>View</q-tooltip>
                          </q-btn>
                        </q-item-section> 
                      </div> 
    <div class="container">
      <q-form class="BlFrm" ref="FFBForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="ffbGradingReportForm.date"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="date">
                        <div class="row items-center justify-end">
                          <q-btn
                            v-close-popup
                            label="Close"
                            color="primary"
                            flat
                          />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>
          </div>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Received Qty in Kgs</th>
                  <th>Rejected Qty in Kgs</th>
                  <th>Rejected No. of bunches</th>
                  <th>Under Ripen</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="ffbGradingReportForm.vehicle_no"
                      :rules="[requiredRange('vehicle_no')]"
                      outlined
                      label="Input"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="ffbGradingReportForm.received_qty_in_kgs"
                      :rules="[requiredRange('received_qty_in_kgs')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="ffbGradingReportForm.rejected_qty_in_kgs"
                      :rules="[requiredRange('rejected_qty_in_kgs')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="ffbGradingReportForm.rejected_no_of_bunches"
                      :rules="[requiredRange('rejected_no_of_bunches')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="ffbGradingReportForm.under_ripen"
                      :rules="[requiredRange('under_ripen')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="input-feilds q-mt-md">
          <span class="input-text" style="width: 100px">Remarks : </span>
          <div style="width: 70%; margin-left: 28px">
            <q-input
              outlined
              dense
              v-model="ffbGradingReportForm.remarks"
              type="textarea"
              float-label="Textarea"
              :max-height="10"
              :min-rows="2"
            />
        </div>
        </div>
        <div class="btns">
          <q-btn
            @click="ffbGradingReportFormOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="ffbGradingReportFormOnReset"
            class="q-pa-xsm"
            style="margin-left: 10px"
            color="secondary"
            label="Reset"
          />
        </div>
      
      </q-form>
    </div>
    
    <q-dialog
                v-model="small"
                :maximized="maximizedToggle"
                transition-show="slide-up"
                transition-hide="slide-down"
                persistent
              >
                <q-layout view="Lhh lpR fff" container class="bg-white">
                  <q-header class="bg-primary q-mt-md">
                    <q-bar class="bg-primary text-white">
                      <q-icon name="feed" />

                      <div class="text-h6">
                        Manual FFB Grading Report Log Sheet 
                      </div>
                      <q-space />

                      <q-btn dense flat icon="close" v-close-popup>
                        <q-tooltip class="bg-white text-primary"
                          >Close</q-tooltip
                        >
                      </q-btn>
                    </q-bar>
                  </q-header>
                  <q-card
                    v-show="showMillDoc"
                  >
                    <div class="q-pt-xl row items-start q-gutter-md">
                      <iframe
                        src="/milloperations/millOperationDocuments/FFBGradingReport.pdf"
                        class="wrapper"
                        frameborder="1"
                          width="100%"
                        height="820px"
                      ></iframe>
                    </div>
                  </q-card>
                </q-layout>
              </q-dialog>
  </q-page>
</template>
<script>
import validations from "src/helpers/validations";
import { date, Notify } from "quasar";
import { mapActions } from "vuex";
export default {
  data() {
    return {
      name: "FFBgradingReport",
      ...validations,
      date: "",
      ffbGradingReportForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        vehicle_no: "",
        received_qty_in_kgs: "",
        rejected_qty_in_kgs: "",
        rejected_no_of_bunches: "",
        under_ripen: "",
        remarks: "",
      },

      maximizedToggle: true,
      visible:false,
small:false,
showMillDoc: false,
    };
  },
  async created() {
    this.UserInfo = this.GetUserInfo();
    this.db = await this.initDB();
    // this.initDB().then((db) => {
    //   this.db = db;
    // });
  },
  mounted() {
    // this.startTime();
  },


  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncFfbSectionFormData"]),

    async syncFfbSectionData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncFfbSectionFormData();
    },

    async ffbGradingReportFormOnSubmit() {
      let userData = JSON.parse(localStorage.getItem('userDetails'))
      const TotalFFBGradingReportDetails = {...this.ffbGradingReportForm,...userData}
      const validate = await this.$refs.FFBForm.validate();

      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/ffbGradingReportLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    
                  },
                  body: JSON.stringify(TotalFFBGradingReportDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ FFB Grading Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.ffbGradingReportFormOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ FFB Grading Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.ffbGradingReportFormOnReset();
              }
            } else {
              this.FfbSectionDataSaveToIndexedDB(TotalFFBGradingReportDetails);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            this.ffbGradingReportFormOnReset();
          }
        } else {
          Notify.create({
            message: "Please fill the form properly",
            color: "negative",
            timeout: 2000,
            position: "top",
          });
        }
      
    },

    ffbGradingReportFormOnReset() {
      this.ffbGradingReportForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        vehicle_no: "",
        received_qty_in_kgs: "",
        rejected_qty_in_kgs: "",
        rejected_no_of_bunches: "",
        under_ripen: "",
        remarks: "",
      };


      this.$nextTick(()=>{
        this.$refs.FFBForm.resetValidation();
      })
      
    },

    FfbSectionDataSaveToIndexedDB(data) {
      const transactionFfbSection = this.db.transaction(
        ["ffbSectionFormData"],
        "readwrite"
      );
      const objectStore = transactionFfbSection.objectStore("ffbSectionFormData");
      objectStore.add(data);

      transactionFfbSection.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionFfbSection.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.ffbGradingReportFormOnReset();
    },
    showDocument() {
      this.visible = true;
      this.small = true;
      setTimeout(() => {
        this.showMillDoc = true;
        this.visible = false;
      }, 1000);
    },
  },
};
</script>
