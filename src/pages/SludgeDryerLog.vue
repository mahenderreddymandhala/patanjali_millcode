<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Sludge Dryer Log
        <q-icon
            name="sync"
            size="lg"
            class="absolute-right"
            style="border: 1px solid green; background-color: #dafdba"
            @click="syncSludgeData()"
          />
      </h4>
    </div>
    <div style="margin-bottom: 50px">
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
      <q-form class="SrFm" ref="sludgeForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%; margin-bottom: 20px"
                dense
                outlined
                v-model="sludgeForm.date"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="sludgeForm.date">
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
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Shift : </span>
              <q-select
                style="width: 55%"
                class="q-mb-md"
                outlined
                dense
                v-model="sludgeForm.shift"
                :options="shift_options"
                label="Shift"
                :rules="[required('Shift')]"
              />
            </div>

            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Time : </span
              ><q-input
                outlined
                dense
                style="width: 55%; margin-bottom: 20px"
                v-model="sludgeForm.dateTime"
                label="Time"
                :rules="[required('Time')]"
              >
              </q-input>
            </div>
          </div>

          <div class="line-tr"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Feed Rate : </span
              ><q-input
                outlined
                dense
                style="width: 55%; margin-bottom: 20px"
                v-model="sludgeForm.feed_rate"
                label="Feed Rate(Kg/hr)"
                :rules="[required('Feed Rate')]"
                type="number"
                :min="0"
              >
              </q-input>
            </div>
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Oil Inlet Temp : </span
              ><q-input
                outlined
                dense
                style="width: 55%; margin-bottom: 20px"
                v-model="sludgeForm.oil_inlet_temperature"
                label="Oil inlet temp"
                :rules="[required('Oil Inlet Temp')]"
                type="number"
                :min="0"
              >
              </q-input>
            </div>

            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Oil Pressure : </span
              ><q-input
                outlined
                dense
                style="width: 55%; margin-bottom: 20px"
                v-model="sludgeForm.oil_pressure"
                label="Oil Pressure"
                :rules="[required('Oil Pressure')]"
                type="number"
                :min="0"
              >
              </q-input>
            </div>
          </div>
        </div>
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Product Temperature in Dryer</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>(TE-101)</th>
                  <th>(TE-102)</th>
                  <th>(TE-103)</th>
                  <th>(TE-104)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="sludgeForm.product_temp_in_dryer_TE_101"
                      :rules="[requiredRange('TE-101')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="sludgeForm.product_temp_in_dryer_TE_102"
                      :rules="[requiredRange('TE_102')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="sludgeForm.product_temp_in_dryer_TE_103"
                      :rules="[requiredRange('TE_103')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="sludgeForm.product_temp_in_dryer_TE_104"
                      :rules="[requiredRange('TE_104')]"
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

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">FD</p>
        </div>

        <div class="row flex flex-center q-mt-md">
          <div class="q-ma-md">
            <table>
              <tr>
                <th>Temp (TG-101) ()</th>
                <th>Pressure <br />(PG-101)<br />MMWC</th>
              </tr>
              <tr>
                <td>
                  <q-input
                    style="width: 100px"
                    dense
                    v-model="sludgeForm.fd_temp_tg_101"
                    :rules="[requiredRange('Temp (TG-101)')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
                <td>
                  <q-input
                    style="width: 100px"
                    dense
                    v-model="sludgeForm.fd_pressure_pg_101"
                    :rules="[requiredRange('PG-101')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
            </table>
          </div>
        </div>

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">ID</p>
        </div>
        <div class="q-ma-md">
          <table>
            <tr>
              <th>ID TE-105 ()</th>
              <th>ID Pressure <br />(PT-101)<br />MMWC</th>
              <th>ID TE-106 ()</th>
              <th>ID Pressure <br />(PT-102)<br />MMWC</th>
              <th>ID Pressure <br />(PT-103)<br />MMWC</th>
            </tr>
            <tr>
              <td>
                <q-input
                  style="width: 100px"
                  dense
                  v-model="sludgeForm.id_te_105"
                  :rules="[requiredRange('TE-105')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
              </td>
              <td>
                <q-input
                  style="width: 100px"
                  dense
                  v-model="sludgeForm.id_pressure_pt_101"
                  :rules="[requiredRange('PT-101')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
              </td>
              <td>
                <q-input
                  style="width: 100px"
                  dense
                  v-model="sludgeForm.id_te_106"
                  :rules="[requiredRange('te_106')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
              </td>
              <td>
                <q-input
                  style="width: 100px"
                  dense
                  v-model="sludgeForm.id_pressure_pt_102"
                  :rules="[requiredRange('PT-102')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
              </td>
              <td>
                <q-input
                  style="width: 100px"
                  dense
                  v-model="sludgeForm.id_pressure_pt_103"
                  :rules="[requiredRange('PT-103')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
              </td>
            </tr>
          </table>
        </div>

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Product Temperature in Cooler</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>(TT-107)()</th>
                  <th>(TT-108)()</th>
                  <th>(TT-109)()</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="sludgeForm.pt_in_cooler_tt_107"
                      :rules="[requiredRange('Forward Cycle1')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="sludgeForm.pt_in_cooler_tt_108"
                      :rules="[requiredRange('Reverse Cycle1')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="sludgeForm.pt_in_cooler_tt_109"
                      :rules="[requiredRange('TT_109')]"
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

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Cooling water Temp & Pressure</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>I/L Temp (TG-103)()</th>
                  <th>O/L Temp (TG-102)()</th>
                  <th>Pressure (PG-103)MMWC</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      dense
                      v-model="sludgeForm.cooling_temp_il_temp"
                      :rules="[requiredRange('I/L Temp')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      dense
                      v-model="sludgeForm.cooling_temp_ol_temp"
                      :rules="[requiredRange('O/L Temp')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      dense
                      v-model="sludgeForm.cooling_temp_pressure"
                      :rules="[requiredRange('PG-103')]"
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
        <div class="input-feilds q-mt-md justify-center">
          <span class="input-text text-wd-hev">Product Moisture % : </span>
          <div style="width: 20%">
            <q-input
              dense
              v-model="sludgeForm.product_moisture"
              :rules="[requiredRange('Product Moisture')]"
              type="number"
              outlined
              label="Input"
              :min="0"
            />
          </div>
        </div>

        <div class="input-feilds q-mt-md justify-center">
          <span class="input-text text-wd-hev">Total Bags : </span>
          <div style="width: 20%">
            <q-input
              dense
              v-model="sludgeForm.total_bags"
              :rules="[requiredRange('Total Bags')]"
              type="number"
              outlined
              label="Input"
              :min="0"
            />
          </div>
        </div>

        <div class="input-feilds q-mt-md">
          <span class="input-text" style="width: 100px">Remarks : </span
          ><q-input
            outlined
            dense
            v-model="sludgeForm.remarks"
            type="textarea"
            float-label="Textarea"
            :max-height="10"
            :min-rows="2"
            style="width: 70%; margin-left: 28px"
          />
        </div>
        <div class="btns">
          <q-btn
            style="margin-left: -80px"
            class="q-pa-sm"
            color="primary"
            label="Submit"
            @click="SludgeReportOnSubmit"
          />
          <q-btn
            @click="SludgeReportOnReset"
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

            <div class="text-h6">Manual Sludge Dryer Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/SludgeDryerReport.pdf"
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
import { Notify, date } from "quasar";
import validations from "../helpers/validations";
import { mapActions } from "vuex";

export default {
  name: "ThermicFluidHeaterLog",
  data() {
    return {
      ...validations,
      shift_options: ["Shift A", "Shift B", "Shift C"],
      unit_options: ["I", "II"],
      date: "",
      sludgeForm: {
        date: date.formatDate(Date.now(), "DD/MM/YYYY"),
        shift: "",
        dateTime: "",
        feed_rate: "",
        oil_inlet_temperature: "",
        oil_pressure: "",
        product_temp_in_dryer_TE_101: "",
        product_temp_in_dryer_TE_102: "",
        product_temp_in_dryer_TE_103: "",
        product_temp_in_dryer_TE_104: "",
        fd_temp_tg_101: "",
        fd_pressure_pg_101: "",
        id_te_105: "",
        id_pressure_pt_101: "",
        id_te_106: "",
        id_pressure_pt_102: "",
        id_pressure_pt_103: "",
        pt_in_cooler_tt_107: "",
        pt_in_cooler_tt_108: "",
        pt_in_cooler_tt_109: "",
        cooling_temp_il_temp: "",
        cooling_temp_ol_temp: "",
        cooling_temp_pressure: "",
        product_moisture: "",
        total_bags: "",
        remarks: "",
        unit: "",
        shift: "",
      },
      maximizedToggle: true,
      visible: false,
      small: false,
      showMillDoc: false,
      UserInfo: {},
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
    this.startClock();
  },
  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncSludgeDryerFormData"]),


    showTimePicker1() {
      this.$refs.timePopup1.show();
    },

    showTimePicker2() {
      this.$refs.timePopup2.show();
    },

    showTimePicker3() {
      this.$refs.timePopup3.show();
    },
    showTimePicker4() {
      this.$refs.timePopup4.show();
    },
    showTimePicker5() {
      this.$refs.timePopup5.show();
    },
    showTimePicker6() {
      this.$refs.timePopup6.show();
    },
    showTimePicker7() {
      this.$refs.timePopup7.show();
    },

    showTimePicker8() {
      this.$refs.timePopup8.show();
    },
    showTimePicker9() {
      this.$refs.timePopup9.show();
    },
    showTimePicker10() {
      this.$refs.timePopup10.show();
    },
    showTimePicker11() {
      this.$refs.timePopup11.show();
    },
    showTimePicker12() {
      this.$refs.timePopup12.show();
    },

    showTimePicker13() {
      this.$refs.timePopup13.show();
    },
    showTimePicker14() {
      this.$refs.timePopup14.show();
    },
    showTimePicker15() {
      this.$refs.timePopup15.show();
    },
    showTimePicker16() {
      this.$refs.timePopup16.show();
    },

    async syncSludgeData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncSludgeDryerFormData();
    },


    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`; // Format time as HH:MM:SS
    },
    // Method to start the clock and update time every second
    startClock() {
      this.sludgeForm.dateTime = this.getCurrentTime();
      setInterval(() => {
        this.sludgeForm.dateTime = this.getCurrentTime();
      }, 1000);
    },

    async SludgeReportOnSubmit() {
      const user = JSON.parse(localStorage.getItem("userDetails"));
      const TotalSludgeReportLogDetails = {
        ...this.sludgeForm,
        ...user,
      };

      const validate = await this.$refs.sludgeForm.validate();

      if (validate) {
        try {
          if (navigator.onLine === true) {
            const response = await fetch(
              "http://localhost/pflipalmdev/web-services/MillOperations/sludgeDryerLogEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(TotalSludgeReportLogDetails),
              }
            );

            const result = await response.json();
            if (result.IsDataUploaded == true) {
              Notify.create({
                message: "✔ Sludge Dryer Details Submitted",
                color: "positive",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              this.SludgeReportOnReset();
            } else if (result.IsDataUploaded == false) {
              Notify.create({
                message: "❌ Sludge Dryer Details Submission Failed",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              this.SludgeReportOnReset();
            }
          } else {
           this. SludgeDryerDataSaveToIndexedDB(TotalSludgeReportLogDetails);
          }
        } catch (error) {
          Notify.create({
            message: "Error while uploading",
            color: "negative",
            position: "top",
            timeout: 2000,
            actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
          });
          this.SludgeReportOnReset();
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

    SludgeReportOnReset() {
      this.sludgeForm = {
        date: date.formatDate(Date.now(), "DD/MM/YYYY"),
        dateTime: "",
        feed_rate: "",
        oil_inlet_temperature: "",
        oil_pressure: "",
        product_temp_in_dryer_TE_101: "",
        product_temp_in_dryer_TE_102: "",
        product_temp_in_dryer_TE_103: "",
        product_temp_in_dryer_TE_104: "",
        fd_temp_tg_101: "",
        fd_pressure_pg_101: "",
        id_te_105: "",
        id_pressure_pt_101: "",
        id_te_106: "",
        id_pressure_pt_102: "",
        id_pressure_pt_103: "",
        pt_in_cooler_tt_107: "",
        pt_in_cooler_tt_108: "",
        pt_in_cooler_tt_109: "",
        cooling_temp_il_temp: "",
        cooling_temp_ol_temp: "",
        cooling_temp_pressure: "",
        product_moisture: "",
        total_bags: "",
        remarks: "",
        unit: "",
        shift: "",
      };

      this.$nextTick(() => {
        this.$refs.sludgeForm.resetValidation();
      });
    },
    // sync process methods
    SludgeDryerDataSaveToIndexedDB(data) {
      const transactionSludgeDryer = this.db.transaction(
        ["sludgeDryerFormData"],
        "readwrite"
      );
      const objectStore = transactionSludgeDryer.objectStore("sludgeDryerFormData");
      objectStore.add(data);

      transactionSludgeDryer.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionSludgeDryer.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.SludgeReportOnReset();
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
<style></style>
