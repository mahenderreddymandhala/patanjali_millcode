<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Unit-2 Daily Readings
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncUnitTwoData()"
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
      <q-form class="BlFrm" ref="unitTwoForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="unitTwoDailyReadingForm.date"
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
                  <th>APSEB</th>
                  <th>3MW Turbine</th>
                  <th>APSEB unit-two</th>
                  <th>750KVA-1</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        unitTwoDailyReadingForm.unit_two_meter_description
                      "
                      :rules="[required('unit_two_meter_description')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_apseb"
                      :rules="[requiredRange('unit_two_apseb')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_3mw_turbine"
                      :rules="[requiredRange('unit_two_mw_turbine')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_apseb_unit_two"
                      :rules="[requiredRange('unit_two_apseb_unit_two')]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_seven_fifty_kva_one
                      "
                      :rules="[requiredRange('unit_two_seven_fifty_kva_one')]"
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
                  <th>750KVA-2</th>
                  <th>Admin</th>
                  <th>WTP-MCC-15</th>
                  <th>RAMP Office</th>
                  <th>Welding DB</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        unitTwoDailyReadingForm.unit_two_seven_fifty_kva_two
                      "
                      :rules="[requiredRange('unit_two_seven_fifty_kva_two')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_admin"
                      :rules="[requiredRange('unit_two_admin')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_wtp_mcc_fifteen"
                      :rules="[requiredRange('unit_two_wtp_mcc_fifteen')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_ramp_office"
                      :rules="[requiredRange('unit_two_ramp_office')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_welding_db"
                      :rules="[requiredRange('unit_two_welding_db')]"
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
                  <th>Turbine Utilities MCC-22</th>
                  <th>Pulvarisation MCC-23</th>
                  <th>ORS-MCC-2</th>
                  <th>ORS-MCC-2A</th>
                  <th>OPS-MCC-5</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        unitTwoDailyReadingForm.unit_two_turbine_utilities_mcc22
                      "
                      :rules="[
                        requiredRange('unit_two_turbine_utilities_mcc22'),
                      ]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_pulvarisation_mcc23
                      "
                      :rules="[requiredRange('unit_two_pulvarisation_mcc23')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_ors_mcc_two"
                      :rules="[requiredRange('unit_two_ors_mcc_two')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_ors_mcc_two_A"
                      :rules="[requiredRange('unit_two_ors_mcc_two_A')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_ops_mcc_five"
                      :rules="[requiredRange('unit_two_ops_mcc_five')]"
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
                  <th>OPS-MCC-5A</th>
                  <th>NRS & KRS-MCC-3</th>
                  <th>NRS & KRS-MCC-3A</th>
                  <th>EFB Pressing MCC-4</th>
                  <th>EFB Pressing MCC-4 A</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitTwoDailyReadingForm.unit_two_ops_mcc_five_A"
                      :rules="[requiredRange('unit_two_ops_mcc_five_A')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_nrs_and_krs_mcc_3"
                      :rules="[requiredRange('unit_two_nrs_and_krs_mcc_3')]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_nrs_and_krs_mcc_3A
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_nrs_and_krs_mcc_3A'
                        ),
                      ]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_ops_efb_pressing_mcc_4
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_ops_efb_pressing_mcc_4'
                        ),
                      ]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_ops_efb_pressing_mcc_4A
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_ops_efb_pressing_mcc_4A'
                        ),
                      ]"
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
                  <th>BHS-MCC-1</th>
                  <th>BHS-MCC-1A</th>
                  <th>Kernal 1ST Pressing MCC-6A</th>
                  <th>Kernal 2ST Pressing MCC-6B</th>
                  <th>Kernal 2ST Pressing MCC-6C</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitTwoDailyReadingForm.unit_two_bhs_mcc_one"
                      :rules="[requiredRange('unit_two_bhs_mcc_one')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_bhs_mcc_one_A"
                      :rules="[requiredRange('unit_two_bhs_mcc_one_A')]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_kernal_one_st_pressing_mcc_sixA
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_kernal_one_st_pressing_mcc_sixA'
                        ),
                      ]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_kernal_two_st_pressing_mcc_sixB
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_kernal_two_st_pressing_mcc_sixB'
                        ),
                      ]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_kernal_two_st_pressing_mcc_sixC
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_kernal_two_st_pressing_mcc_sixC'
                        ),
                      ]"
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
                  <th>Plant Lighting-A080</th>
                  <th>UF & RO</th>
                  <th>ETP</th>
                  <th>BOILER-1080</th>
                  <th>ASH & FUEL Handling</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        unitTwoDailyReadingForm.unit_two_plant_lighting_A080
                      "
                      :rules="[requiredRange('unit_two_plant_lighting_A080')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_uf_and_ro"
                      :rules="[requiredRange('unit_two_uf_and_ro')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_etp"
                      :rules="[requiredRange('unit_two_etp')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_boiler_A080"
                      :rules="[requiredRange('unit_two_boiler_A080')]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_ash_and_fuel_handling
                      "
                      :rules="[requiredRange('unit_two_ash_and_fuel_handling')]"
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
                  <th>Work Shop (Hr Office)</th>
                  <th>LAB</th>
                  <th>DG</th>
                  <th>Unit-1</th>
                  <th>Bus Coupler</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        unitTwoDailyReadingForm.unit_two_workshop_hr_office
                      "
                      :rules="[requiredRange('unit_two_workshop_hr_office')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_lab"
                      :rules="[requiredRange('unit_two_lab')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_dg"
                      :rules="[requiredRange('unit_two_dg')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_unit_one"
                      :rules="[requiredRange('unit_two_unit_one')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_bus_coupler"
                      :rules="[requiredRange('unit_two_bus_coupler')]"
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
                  <th>TG supply to new mee plant PCC</th>
                  <th>APSEB to New Mee plant PCC</th>
                  <th>New Mee Plant</th>
                  <th>Dryer</th>
                  <th>Cooling tower</th>
                  <th>TFH</th>
                  <th>Spare</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        unitTwoDailyReadingForm.unit_two_tg_supply_to_new_mee_plant_pcc
                      "
                      :rules="[requiredRange('unit_two_tg_supply_to_new_mee_plant_pcc')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_apseb_to_new_mee_plant_pcc"
                      :rules="[requiredRange('unit_two_apseb_to_new_mee_plant_pcc')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_new_mee_plant"
                      :rules="[requiredRange('unit_two_new_mee_plant')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_dryer"
                      :rules="[requiredRange('unit_two_dryer')]"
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
                      v-model="unitTwoDailyReadingForm.unit_two_cooling_tower"
                      :rules="[requiredRange('unit_two_cooling_tower')]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_tfh
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_tfh'
                        ),
                      ]"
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
                      v-model="
                        unitTwoDailyReadingForm.unit_two_spare
                      "
                      :rules="[
                        requiredRange(
                          'unit_two_spare'
                        ),
                      ]"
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
                  <th>P.K.O</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="unitTwoDailyReadingForm.gen_details_tg_units"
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
                      v-model="unitTwoDailyReadingForm.gen_details_apseb_units"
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
                      v-model="unitTwoDailyReadingForm.gen_details_dg_units"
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
                      v-model="
                        unitTwoDailyReadingForm.gen_details_diesel_consump_ltrs
                      "
                      :rules="[
                        requiredRange('gen_details_diesel_consump_ltrs'),
                      ]"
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
                      v-model="
                        unitTwoDailyReadingForm.gen_details_pko
                      "
                      :rules="[
                        requiredRange('gen_details_pko'),
                      ]"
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
            @click="unitTwoDailyReadingFormOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="unitTwoDailyReadingFormOnReset"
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
                        Manual Daily-2 Unit Readings Log Sheet 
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
                        src="/milloperations/millOperationDocuments/unit2LogSheetReport.pdf"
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
      unitTwoDailyReadingForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        unit_two_meter_description: "",
        unit_two_apseb: "", //
        unit_two_3mw_turbine: "",
        unit_two_apseb_unit_two: "", //
        unit_two_seven_fifty_kva_one: "", //
        unit_two_seven_fifty_kva_two: "", //
        unit_two_admin: "", //
        unit_two_wtp_mcc_fifteen: "",
        unit_two_welding_db: "",
        unit_two_turbine_utilities_mcc22: "",
        unit_two_pulvarisation_mcc23: "",
        unit_two_ors_mcc_two: "",
        unit_two_ors_mcc_two_A: "",
        unit_two_ops_mcc_five: "",

        unit_two_ops_mcc_five_A:"",
        unit_two_nrs_and_krs_mcc_3:"",
        unit_two_nrs_and_krs_mcc_3A:"",
        unit_two_ops_efb_pressing_mcc_4:"",
        unit_two_ops_efb_pressing_mcc_4A:"",

        unit_two_bhs_mcc_one: "",
        unit_two_bhs_mcc_one_A: "",
        unit_two_kernal_one_st_pressing_mcc_sixA: "",
        unit_two_kernal_two_st_pressing_mcc_sixB: "",
        // unit_two_kernal_two_st_pressing_mcc_sixB_A: "", ///
        // unit_two_bhs_mcc_one: "",
        // unit_two_bhs_mcc_one_A: "",
        // unit_two_kernal_one_st_pressing_mcc_sixA: "",
        // unit_two_kernal_two_st_pressing_mcc_sixB: "",
        unit_two_kernal_two_st_pressing_mcc_sixC: "", ////

        unit_two_plant_lighting_A080: "",
        unit_two_uf_and_ro: "",
        unit_two_etp: "",
        unit_two_boiler_A080: "",
        unit_two_ash_and_fuel_handling: "", ///
        unit_two_workshop_hr_office: "",
        unit_two_lab: "",
        unit_two_dg: "",
        unit_two_unit_one: "",
        unit_two_bus_coupler: "", ///
        unit_two_tg_supply_to_new_mee_plant_pcc: "",
        unit_two_apseb_to_new_mee_plant_pcc: "",
        unit_two_new_mee_plant:"",
        unit_two_dryer: "",
        unit_two_cooling_tower: "",
        unit_two_tfh: "",
        unit_two_spare: "",

        //generation details
        gen_details_tg_units: "",
        gen_details_apseb_units: "",
        gen_details_dg_units: "",
        gen_details_diesel_consump_ltrs: "",
        gen_details_pko: "",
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

    async syncUnitTwoData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncUnitTwoFormData();
    },

    // getCurrentTime() {
    //   const now = new Date();
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncUnitTwoFormData"]),
  

    async unitTwoDailyReadingFormOnSubmit() {

      let user= JSON.parse(localStorage.getItem('userDetails'))
      const totalUnitTowDailyReadingDetails = {...this.unitTwoDailyReadingForm,...user}
      const validate = await this.$refs.unitTwoForm.validate();


      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/unit2DailyReadingsLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(totalUnitTowDailyReadingDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ Unit Two Daily Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                // this.unitTwoDailyReadingFormOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ Unit Two Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                // this.unitTwoDailyReadingFormOnReset();
              }
            } else {
              this.UnitTwoDataSaveToIndexedDB(totalUnitTowDailyReadingDetails);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            // this.unitTwoDailyReadingFormOnReset();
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

    unitTwoDailyReadingFormOnReset() {
      this.unitTwoDailyReadingForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        unit_two_meter_description: "",
        unit_two_mw_turbine: "",
        unit_two_apseb: "",
        unit_two_three_eight_zero_kva_two: "",
        unit_two_seven_fifty_kva_one: "",
        unit_two_fifty_kva_one: "",
        unit_two_corporate_office: "",
        unit_two_admin: "",
        unit_two_wtp_mcc_fifteen: "",
        unit_two_turbine_utilities_mcc22: "",
        unit_two_pulvarisation_mcc23: "",

        unit_two_ops_mcc_five_A:"",
        unit_two_nrs_and_krs_mcc_3:"",
        unit_two_nrs_and_krs_mcc_3A:"",
        unit_two_ops_efb_pressing_mcc_4:"",
        unit_two_ops_efb_pressing_mcc_4A:"",

        unit_two_ors_mcc_two: "",
        unit_two_ors_mcc_two_A: "",
        unit_two_ops_mcc_five: "",
        unit_two_bhs_mcc_one: "",
        unit_two_bhs_mcc_one_A: "",
        unit_two_kernal_one_st_pressing_mcc_sixA: "",
        unit_two_kernal_two_st_pressing_mcc_sixB: "",
        unit_two_kernal_two_st_pressing_mcc_sixC: "",
      };
      this.$nextTick(()=>{
        this.$refs.unitTwoForm.resetValidation();
      })
    },
    UnitTwoDataSaveToIndexedDB(data) {
      const transactionUnitTwo = this.db.transaction(
        ["unitTwoDailyReadingFormData"],
        "readwrite"
      );
      const objectStore = transactionUnitTwo.objectStore("unitTwoDailyReadingFormData");
      objectStore.add(data);

      transactionUnitTwo.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionUnitTwo.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      // this.unitTwoDailyReadingFormOnReset();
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
