<template>
  <q-page style="min-height:90%">
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Log Sheet Of 3MW Turbo
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
           @click="syncLogSheetOf3MWTurboData()"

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
      <q-form class="BlFrm" ref="LogSheetForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="logSheetOfTurboForm.date"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="logSheetOfTurboForm.date">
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
              <span class="input-text input-text-bl-frm">Shift : </span
              ><q-select
                style="width: 55%"
                dense
                outlined
                :options="options"
                label="shift"
                v-model="logSheetOfTurboForm.shift"
                :rules="[required('shift')]"
              />
            </div>
          </div>
          <div class="line-tr"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Time : </span>
              <q-input
                outlined
                dense
                style="width: 55%; margin-bottom: 20px"
                v-model="logSheetOfTurboForm.date_time"
                label="Time"
                :rules="[required('Time')]"
              >
              </q-input>
            </div>
          </div>
        </div>

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">
            AC Generator Details: Make TDPS 3Phase, 3750KVA, 3000KW, 4POLE
          </p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">Date</th>
                  <th colspan="3">Voltage</th>
                </tr>
                <tr>
                  <th>RPM</th>
                  <th>KW</th>
                  <th>RY</th>
                  <th>YB</th>
                  <th>BR</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="logSheetOfTurboForm.date_rpm"
                      :rules="[requiredRange('date_rpm')]"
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
                      v-model="logSheetOfTurboForm.date_kw"
                      :rules="[requiredRange('date_kw')]"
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
                      v-model="logSheetOfTurboForm.voltage_ry"
                      :rules="[requiredRange('voltage_ry')]"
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
                      v-model="logSheetOfTurboForm.voltage_yb"
                      :rules="[requiredRange('voltage_yb')]"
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
                      v-model="logSheetOfTurboForm.voltage_br"
                      :rules="[requiredRange('voltage_br')]"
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
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="3">Phase Current</th>
                  <th>Acitve Power</th>
                  <th>Reactive Power</th>
                 
                </tr>
                <tr>
                  <th>R</th>
                  <th>Y</th>
                  <th>B</th>
                  <th>KW</th>
                  <th>KVAR</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="logSheetOfTurboForm.phase_current_r"
                      :rules="[requiredRange('phase_current_r')]"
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
                      v-model="logSheetOfTurboForm.phase_current_y"
                      :rules="[requiredRange('phase_current_y')]"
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
                      v-model="logSheetOfTurboForm.phase_current_b"
                      :rules="[requiredRange('phase_current_b')]"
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
                      v-model="logSheetOfTurboForm.active_power_kw"
                      :rules="[requiredRange('active_power_kw')]"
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
                      v-model="logSheetOfTurboForm.reactive_power_kvar"
                      :rules="[requiredRange('reactive_power_kvar')]"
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
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Apparent Power</th>
                  <th colspan="2">Energy</th>
                  <th colspan="1">Excitation Voltage</th>
                </tr>
                <tr>
                  <th>KVA</th>
                  <th>KWH</th>
                  <th>KVAH</th>
                  <th>V</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="logSheetOfTurboForm.apparent_power_kva"
                      :rules="[requiredRange('apparent_power_kva')]"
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
                      v-model="logSheetOfTurboForm.energy_kwh"
                      :rules="[requiredRange('energy_kwh')]"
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
                      v-model="logSheetOfTurboForm.energy_kvah"
                      :rules="[requiredRange('energy_kvah')]"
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
                      v-model="logSheetOfTurboForm.excitation_voltage_v"
                      :rules="[requiredRange('excitation_voltage_v')]"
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
        <div class="btns">
          <q-btn
            @click="logSheetOfTurboFormOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="logSheetOfTurboFormOnReset"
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
                        Manual Log Sheet of 3MW Turbo 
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
                        src="/milloperations/millOperationDocuments/Logsheetof3MWTurboReport.pdf"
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
import { date, Notify } from "quasar";
import validations from "../helpers/validations";
import { mapActions } from "vuex";
export default {
  name: "uFandRo",
  data() {
    return {
      ...validations,
      date: "",
      shift: "",
      time: new Date().toLocaleTimeString(),
      options: ["Shift A", "Shift B", "Shift C"],
      logSheetOfTurboForm: {
        shift: "",
        //date and voltage
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        shift: "",
        date_time:"",
        date_rpm: "",
        date_kw: "",
        voltage_ry: "",
        voltage_yb: "",
        voltage_br: "",

        phase_current_r: "",
        phase_current_y: "",
        phase_current_b: "",
        active_power_kw: "",
        reactive_power_kvar: "",
        apparent_power_kva: "",

        energy_kwh: "",
        energy_kvah: "",
        excitation_voltage_v: "",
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
 },

  mounted() {
    this.startClock();
  },

  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb",["syncLogSheetOf3MWTurboFormData"]),

    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`; // Format time as HH:MM:SS
    },
    // Method to start the clock and update time every second
    startClock() {
      this.logSheetOfTurboForm.date_time = this.getCurrentTime(); // Set initial time
      setInterval(() => {
        this.logSheetOfTurboForm.date_time = this.getCurrentTime(); // Update time every second
      }, 1000); // Update every 1 second
    },

    async logSheetOfTurboFormOnSubmit() {

      let userData = JSON.parse(localStorage.getItem('userDetails'))

      const TotalLogSheetTurboFormDetails={...this.logSheetOfTurboForm,...userData}
      const validate = await this.$refs.LogSheetForm.validate();


      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/3mwTurboLogSheetEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(TotalLogSheetTurboFormDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ 3MW Turbo Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.logSheetOfTurboFormOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ 3MW Turbo Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.logSheetOfTurboFormOnReset();
              }
            } else {
              this.LogSheetOf3MWTurboDataSaveToIndexedDB(TotalLogSheetTurboFormDetails);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            this.logSheetOfTurboFormOnReset();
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
    LogSheetOf3MWTurboDataSaveToIndexedDB(data){
      const logSheetOf3MWTurboTransaction = this.db.transaction(
        ["logSheetOf3MWTurboFormData"],
        "readwrite"
      );
      const objectStore = logSheetOf3MWTurboTransaction.objectStore("logSheetOf3MWTurboFormData");
      objectStore.add(data);

      logSheetOf3MWTurboTransaction.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      logSheetOf3MWTurboTransaction.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
        });
      };

      this.logSheetOfTurboFormOnReset();
    

    },
    async syncLogSheetOf3MWTurboData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncLogSheetOf3MWTurboFormData();
    },

    logSheetOfTurboFormOnReset() {

      this.logSheetOfTurboForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        shift: "",
        date_time:"",
        date_rpm: "",
        date_kw: "",
        voltage_ry: "",
        voltage_yb: "",
        voltage_br: "",
        phase_current_r: "",
        phase_current_y: "",
        phase_current_b: "",
        active_power_kw: "",
        reactive_power_kvar: "",
        apparent_power_kva: "",

        energy_kwh: "",
        energy_kvah: "",
        excitation_voltage_v: "",
      };
      this.$nextTick(()=>{
        this.$refs.LogSheetForm.resetValidation();
      })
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
