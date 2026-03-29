<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Unit-1 Daily Readings
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncUnitOneData()"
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
      <q-form class="BlFrm" ref="unitOneForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="unitOneDailyReadingForm.date"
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
                  <th>Meter Description</th>
                  <th>0.5 MW Turbine</th>
                  <th>EPDCL Unit1</th>
                  <th>380 KVA-2</th>
                  <th>125 KVA</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.unit_one_meter_description"
                      :rules="[required('unit_one_meter_description')]"
                      type="text"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.unit_one_mw_turbine"
                      :rules="[requiredRange('unit_one_mw_turbine')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_epdcl_unit"
                      :rules="[requiredRange('unit_one_epdcl_unit')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_three_eight_zero_kva_two"
                      :rules="[requiredRange('unit_one_three_eight_zero_kva_two')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_one_two_five_kva"
                      :rules="[requiredRange('unit_one_one_two_five_kva')]"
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
                  <th>Lighting-A079</th>
                  <th>Corporate Office</th>
                  <th>Admin</th>
                  <th>RAMP Office ACS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.unit_one_lighting_a_zero_seven_nine"
                      :rules="[requiredRange('unit_one_lighting_a_zero_seven_nine')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_corporate_office"
                      :rules="[requiredRange('unit_one_corporate_office')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_admin"
                      :rules="[requiredRange('unit_one_admin')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_ramp_office_acs"
                      :rules="[requiredRange('unit_one_ramp_office_acs')]"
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
                  <th>RAMP Office Lighting</th>
                  <th>A079 Kernel MCC-5</th>
                  <th>A079 SFB Handling MCC-2</th>
                  <th>A079 Pump House MCC-8</th>
                  <th>A079 Press Section MCC-3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.unit_one_ramp_office_lighting"
                      :rules="[requiredRange('unit_one_ramp_office_lighting')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_nine_kernal_mcc_five"
                      :rules="[requiredRange('unit_one_a_zero_seven_nine_kernal_mcc_five')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_nine_sfb_handling_mcc_two"
                      :rules="[requiredRange('unit_one_a_zero_seven_nine_sfb_handling_mcc_two')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_nine_pump_house_mcc_eight"
                      :rules="[requiredRange('unit_one_a_zero_seven_nine_pump_house_mcc_eight')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_nine_press_section_mcc_three"
                      :rules="[requiredRange('unit_one_a_zero_seven_nine_press_section_mcc_three')]"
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
                  <th>A079 Marshaling YRD MCC-1</th>
                  <th>A079 Clarification MCC-4</th>
                  <th>A079 MCC-7</th>
                  <th>A079 MCC-6</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_nine_marshaling_yrd_mcc_one"
                      :rules="[requiredRange('unit_one_a_zero_seven_nine_marshaling_yrd_mcc_one')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_nine_clarification_mcc_four"
                      :rules="[requiredRange('unit_one_a_zero_seven_nine_clarification_mcc_four')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_mcc_seven"
                      :rules="[requiredRange('unit_one_a_zero_seven_mcc_seven')]"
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
                      v-model="unitOneDailyReadingForm.unit_one_a_zero_seven_mcc_six"
                      :rules="[requiredRange('unit_one_a_zero_seven_mcc_six')]"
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
          <p class="text-center q-mt-sm">Out Side Readings</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="3">Switch Yard</th>
                </tr>
                <tr>
                  <th>APSEB Incomer (Feeder-1)</th>
                  <th>APSEB Supply to New Mee Plant PCC (Feeder-2)</th>
                  <th>APSEB Supply at Old PCC (Feeder-3)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.switch_yard_apseb_incomer_feeder_one"
                      :rules="[requiredRange('switch_yard_apseb_incomer_feeder_one')]"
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
                      v-model="unitOneDailyReadingForm.switch_yard_apseb_supply_to_new_mee_plant_feeder_two"
                      :rules="[requiredRange('switch_yard_apseb_supply_to_new_mee_plant_feeder_two')]"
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
                      v-model="unitOneDailyReadingForm.switch_yard_apseb_supply_at_old_pcc_feeder_three"
                      :rules="[requiredRange('switch_yard_apseb_supply_at_old_pcc_feeder_three')]"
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
                  <th colspan="7">MEE Plant</th>
                </tr>
                <tr>
                  <th>New MEE plant</th>
                  <th>Dryer</th>
                  <th>Cooling tower</th>
                  <th>TFH</th>
                  <th>Old Mee plant</th>
                  <th>New ETP</th>
                  <th>ESP</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.mee_plant_new_mee_plant"
                      :rules="[requiredRange('mee_plant_new_mee_plant')]"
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
                      v-model="unitOneDailyReadingForm.mee_plant_dryer"
                      :rules="[requiredRange('mee_plant_dryer')]"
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
                      v-model="unitOneDailyReadingForm.mee_plant_cooling_tower"
                      :rules="[requiredRange('mee_plant_cooling_tower')]"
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
                      v-model="unitOneDailyReadingForm.mee_plant_tfh"
                      :rules="[requiredRange('mee_plant_tfh')]"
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
                      v-model="unitOneDailyReadingForm.mee_plant_old_mee_plat"
                      :rules="[requiredRange('mee_plant_old_mee_plat')]"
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
                      v-model="unitOneDailyReadingForm.mee_plant_new_etp"
                      :rules="[requiredRange('mee_plant_new_etp')]"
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
                      v-model="unitOneDailyReadingForm.mee_plant_esp"
                      :rules="[requiredRange('mee_plant_esp')]"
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
          <p class="text-center q-mt-sm">Generation Details</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>T.G Units</th>
                  <th>APSEB Units</th>
                  <th>D.G Units</th>
                  <th>Diesel Consump LTRS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitOneDailyReadingForm.gen_details_tg_units"
                      :rules="[requiredRange('gen_details_tg_units')]"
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
                      v-model="unitOneDailyReadingForm.gen_details_apseb_units"
                      :rules="[requiredRange('gen_details_apseb_units')]"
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
                      v-model="unitOneDailyReadingForm.gen_details_dg_units"
                      :rules="[requiredRange('gen_details_dg_units')]"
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
                      v-model="unitOneDailyReadingForm.gen_details_diesel_consump_ltrs"
                      :rules="[requiredRange('gen_details_diesel_consump_ltrs')]"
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
            @click="unitOneDailyReadingFormOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="unitOneDailyReadingFormOnReset"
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
                        Manual UNIT-1 Dailay Readings Log Sheet 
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
                        src="/milloperations/millOperationDocuments/unit1LogReport.pdf"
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
      unitOneDailyReadingForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        unit_one_meter_description: "",
        unit_one_mw_turbine: "",
        unit_one_epdcl_unit: "",
        unit_one_three_eight_zero_kva_two: "",
        unit_one_one_two_five_kva: "",
        unit_one_lighting_a_zero_seven_nine: "",
        unit_one_corporate_office: "",
        unit_one_admin: "",
        unit_one_ramp_office_acs: "",
        unit_one_ramp_office_lighting: "",
        unit_one_a_zero_seven_nine_kernal_mcc_five: "",
        unit_one_a_zero_seven_nine_sfb_handling_mcc_two: "",
        unit_one_a_zero_seven_nine_pump_house_mcc_eight: "",
        unit_one_a_zero_seven_nine_press_section_mcc_three: "",
        unit_one_a_zero_seven_nine_marshaling_yrd_mcc_one: "",
        unit_one_a_zero_seven_nine_clarification_mcc_four: "",
        unit_one_a_zero_seven_mcc_seven: "",
        unit_one_a_zero_seven_mcc_six: "",

        //out side readings
        //switch yard
        switch_yard_apseb_incomer_feeder_one: "",
        switch_yard_apseb_supply_to_new_mee_plant_feeder_two: "",
        switch_yard_apseb_supply_at_old_pcc_feeder_three: "",

        //mee plant
        mee_plant_new_mee_plant:"",
        mee_plant_dryer:"",
        mee_plant_cooling_tower:"",
        mee_plant_tfh:"",
        mee_plant_old_mee_plat:"",
        mee_plant_new_etp:"",
        mee_plant_esp:"",

        //generation details
        gen_details_tg_units:"",
        gen_details_apseb_units:"",
        gen_details_dg_units:"",
        gen_details_diesel_consump_ltrs:"",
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
    ...mapActions("indexedDb", ["syncUnitOneDailyReadingFormData"]),

    async syncUnitOneData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncUnitOneDailyReadingFormData();
    },
    async unitOneDailyReadingFormOnSubmit() {

      let user= JSON.parse(localStorage.getItem('userDetails'))
      const totalUnitOneFormDetails = {...this.unitOneDailyReadingForm,...user}
      const validate = await this.$refs.unitOneForm.validate();

      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/unit1DailyReadingsLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(totalUnitOneFormDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ Unit One Daily Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.unitOneDailyReadingFormOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ Unit One Daily Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.unitOneDailyReadingFormOnReset();
              }
            } else {
              this.UnitOneDataSaveToIndexedDB(totalUnitOneFormDetails);

            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            this.unitOneDailyReadingFormOnReset();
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

    unitOneDailyReadingFormOnReset() {
      this.unitOneDailyReadingForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        unit_one_meter_description: "",
        unit_one_mw_turbine: "",
        unit_one_epdcl_unit: "",
        unit_one_three_eight_zero_kva_two: "",
        unit_one_one_two_five_kva: "",
        unit_one_lighting_a_zero_seven_nine: "",
        unit_one_corporate_office: "",
        unit_one_admin: "",
        unit_one_ramp_office_acs: "",
        unit_one_ramp_office_lighting: "",
        unit_one_a_zero_seven_nine_kernal_mcc_five: "",
        unit_one_a_zero_seven_nine_sfb_handling_mcc_two: "",
        unit_one_a_zero_seven_nine_pump_house_mcc_eight: "",
        unit_one_a_zero_seven_nine_press_section_mcc_three: "",
        unit_one_a_zero_seven_nine_marshaling_yrd_mcc_one: "",
        unit_one_a_zero_seven_nine_clarification_mcc_four: "",
        unit_one_a_zero_seven_mcc_seven: "",
        unit_one_a_zero_seven_mcc_six: "",

        //out side readings
        //switch yard
        switch_yard_apseb_incomer_feeder_one: "",
        switch_yard_apseb_supply_to_new_mee_plant_feeder_two: "",
        switch_yard_apseb_supply_at_old_pcc_feeder_three: "",

        //mee plant
        mee_plant_new_mee_plant:"",
        mee_plant_dryer:"",
        mee_plant_cooling_tower:"",
        mee_plant_tfh:"",
        mee_plant_old_mee_plat:"",
        mee_plant_new_etp:"",
        mee_plant_esp:"",

        //generation details
        gen_details_tg_units:"",
        gen_details_apseb_units:"",
        gen_details_dg_units:"",
        gen_details_diesel_consump_ltrs:"",
      };

      this.$nextTick(()=>{
        this.$refs.unitOneForm.resetValidation();
      })

    },
    UnitOneDataSaveToIndexedDB(data) {
      const transactionUnitOne = this.db.transaction(
        ["unitOneDailyReadingFormData"],
        "readwrite"
      );
      const objectStore = transactionUnitOne.objectStore("unitOneDailyReadingFormData");
      objectStore.add(data);

      transactionUnitOne.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionUnitOne.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.unitOneDailyReadingFormOnReset();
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
