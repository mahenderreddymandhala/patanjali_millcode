<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        DAILY PROCESS CONTROL REPORT
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncDailyProcessControlReportData"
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
      <q-form ref="dailyProcessForm" class="BlFrm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <div class="input-feilds">
                <span class="input-text input-text-bl-frm">Time : </span>
                <q-input
                  outlined
                  dense
                  style="width: 55%; margin-bottom: 20px"
                  v-model="DailyProcessControlReportForm.dateTime"
                  label="Time"
                  :rules="[required('Time')]"
                >
                </q-input>
              </div>
            </div>

            <div class="input-feilds"></div>
          </div>

          <div class="right-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="DailyProcessControlReportForm[`date`]"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="DailyProcessControlReportForm[`date`]">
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
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">LOSSES</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th rowspan="14">SAMPLE</th>
                  <th rowspan="14">OIL %</th>
                  <th rowspan="14">VM %</th>
                  <th rowspan="14">NOS %</th>
                  <th rowspan="14">OIL/DM %</th>
                  <th rowspan="14">OIL / NOS%</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Press Cake Fibre No.1</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.press_cake_fibre_no_1_oil
                      "
                      :rules="[requiredRange('press_cake_fibre_no_1_oil')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_1_vm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_2_vm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_1_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_1_nos')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_1_oil_dm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_1_oil_dm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_1_oil_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_1_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press Cake Fibre No.2</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.press_cake_fibre_no_2_oil
                      "
                      :rules="[requiredRange('press_cake_fibre_no_2_oil')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_2_vm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_2_vm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_2_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_2_nos')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_2_oil_dm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_2_oil_dm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_2_oil_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_2_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press Cake Fibre No.3</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.press_cake_fibre_no_3_oil
                      "
                      :rules="[requiredRange('press_cake_fibre_no_3_oil')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_3_vm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_3_vm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_3_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_3_nos')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_3_oil_dm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_3_oil_dm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_3_oil_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_3_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press Cake Fibre No.4</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.press_cake_fibre_no_4_oil
                      "
                      :rules="[requiredRange('press_cake_fibre_no_4_oil')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_4_vm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_4_vm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_4_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_4_nos')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_4_oil_dm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_4_oil_dm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_4_oil_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_4_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press Cake Fibre No.5</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.press_cake_fibre_no_5_oil
                      "
                      :rules="[requiredRange('press_cake_fibre_no_5_oil')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_5_vm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_5_vm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_5_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_5_nos')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_5_oil_dm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_5_oil_dm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_5_oil_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_5_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press Cake Fibre No.6</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.press_cake_fibre_no_6_oil
                      "
                      :rules="[requiredRange('press_cake_fibre_no_6_oil')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_6_vm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_6_vm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_6_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_6_nos')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_6_oil_dm
                      "
                      :rules="[requiredRange('press_cake_fibre_no_6_oil_dm')]"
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
                        DailyProcessControlReportForm.press_cake_fibre_no_6_oil_nos
                      "
                      :rules="[requiredRange('press_cake_fibre_no_6_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Sludge Bef. Decanter</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.sludge_bef_decanter_oil
                      "
                      :rules="[requiredRange('sludge_bef_decanter')]"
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
                        DailyProcessControlReportForm.sludge_bef_decanter_vm
                      "
                      :rules="[requiredRange('sludge_bef_decanter_vm')]"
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
                        DailyProcessControlReportForm.sludge_bef_decanter_nos
                      "
                      :rules="[requiredRange('sludge_bef_decanter_nos')]"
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
                        DailyProcessControlReportForm.sludge_bef_decanter_oil_dm
                      "
                      :rules="[requiredRange('sludge_bef_decanter_oil_dm')]"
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
                        DailyProcessControlReportForm.sludge_bef_decanter_oil_nos
                      "
                      :rules="[requiredRange('sludge_bef_decanter_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Sludge Ex- Decanter</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.sludge_ex_decanter_oil
                      "
                      :rules="[requiredRange('sludge_ex_decanter')]"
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
                        DailyProcessControlReportForm.sludge_ex_decanter_vm
                      "
                      :rules="[requiredRange('sludge_ex_decanter_vm')]"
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
                        DailyProcessControlReportForm.sludge_ex_decanter_nos
                      "
                      :rules="[requiredRange('sludge_ex_decanter_nos')]"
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
                        DailyProcessControlReportForm.sludge_ex_decanter_oil_dm
                      "
                      :rules="[requiredRange('sludge_ex_decanter_oil_dm')]"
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
                        DailyProcessControlReportForm.sludge_ex_decanter_oil_nos
                      "
                      :rules="[requiredRange('sludge_ex_decanter_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Solid Ex- Decanter</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.solid_ex_decanter_oil
                      "
                      :rules="[requiredRange('solid_ex_decanter')]"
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
                        DailyProcessControlReportForm.solid_ex_decanter_vm
                      "
                      :rules="[requiredRange('solid_ex_decanter_vm')]"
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
                        DailyProcessControlReportForm.solid_ex_decanter_nos
                      "
                      :rules="[requiredRange('solid_ex_decanter_nos')]"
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
                        DailyProcessControlReportForm.solid_ex_decanter_oil_dm
                      "
                      :rules="[requiredRange('solid_ex_decanter_oil_dm')]"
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
                        DailyProcessControlReportForm.solid_ex_decanter_oil_nos
                      "
                      :rules="[requiredRange('solid_ex_decanter_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Condensate Water</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.condensate_water_oil
                      "
                      :rules="[requiredRange('condensate_water_oil')]"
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
                        DailyProcessControlReportForm.condensate_water_vm
                      "
                      :rules="[requiredRange('condensate_water_vm')]"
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
                        DailyProcessControlReportForm.condensate_water_nos
                      "
                      :rules="[requiredRange('condensate_water_nos')]"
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
                        DailyProcessControlReportForm.condensate_water_oil_dm
                      "
                      :rules="[requiredRange('condensate_water_oil_dm')]"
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
                        DailyProcessControlReportForm.condensate_water_oil_nos
                      "
                      :rules="[requiredRange('condensate_water_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Empty Bunches</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.empty_bunches_oil"
                      :rules="[requiredRange('empty_bunches_oil')]"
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
                      v-model="DailyProcessControlReportForm.empty_bunches_vm"
                      :rules="[requiredRange('empty_bunches_vm')]"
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
                      v-model="DailyProcessControlReportForm.empty_bunches_nos"
                      :rules="[requiredRange('empty_bunches_nos')]"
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
                        DailyProcessControlReportForm.empty_bunches_oil_dm
                      "
                      :rules="[requiredRange('empty_bunches_oil_dm')]"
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
                        DailyProcessControlReportForm.empty_bunches_oil_nos
                      "
                      :rules="[requiredRange('empty_bunches_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Shredded fibre</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.sharedded_fibre_oil
                      "
                      :rules="[requiredRange('sharedded_fibre_oil')]"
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
                      v-model="DailyProcessControlReportForm.sharedded_fibre_vm"
                      :rules="[requiredRange('sharedded_fibre_vm')]"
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
                        DailyProcessControlReportForm.sharedded_fibre_nos
                      "
                      :rules="[requiredRange('sharedded_fibre_nos')]"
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
                        DailyProcessControlReportForm.sharedded_fibre_oil_dm
                      "
                      :rules="[requiredRange('sharedded_fibre_oil_dm')]"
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
                        DailyProcessControlReportForm.sharedded_fibre_oil_nos
                      "
                      :rules="[requiredRange('sharedded_fibre_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Effluent</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.effulent_oil"
                      :rules="[requiredRange('effulent_oil')]"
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
                      v-model="DailyProcessControlReportForm.effulent_vm"
                      :rules="[requiredRange('effulent_vm')]"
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
                      v-model="DailyProcessControlReportForm.effulent_nos"
                      :rules="[requiredRange('effulent_nos')]"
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
                      v-model="DailyProcessControlReportForm.effulent_oil_dm"
                      :rules="[requiredRange('effulent_oil_dm')]"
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
                      v-model="DailyProcessControlReportForm.effulent_oil_nos"
                      :rules="[requiredRange('effulent_oil_nos')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Palm Nut Shell</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.palm_nut_shell_oil"
                      :rules="[requiredRange('palm_nut_shell_oil')]"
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
                      v-model="DailyProcessControlReportForm.palm_nut_shell_vm"
                      :rules="[requiredRange('palm_nut_shell_vm')]"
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
                      v-model="DailyProcessControlReportForm.palm_nut_shell_nos"
                      :rules="[requiredRange('palm_nut_shell_nos')]"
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
                        DailyProcessControlReportForm.palm_nut_shell_oil_dm
                      "
                      :rules="[requiredRange('palm_nut_shell_oil_dm')]"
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
                        DailyProcessControlReportForm.palm_nut_shell_oil_nos
                      "
                      :rules="[requiredRange('palm_nut_shell_oil_nos')]"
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

        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <tbody>
                <tr>
                  <td>Unstripped Bunches %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.unstripped_bunches"
                      :rules="[requiredRange('unstripped_bunches')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>Fruit Lets in Stripped Bunches %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.fruits_lets_in_stripped_bunches
                      "
                      :rules="[
                        requiredRange('fruits_lets_in_stripped_bunches'),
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
          <p class="text-center q-mt-sm">PRESS CAKE ANALYSIS %</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th rowspan="6">SAMPLE</th>
                  <th rowspan="6">WHL. NUT</th>
                  <th rowspan="6">FIBRE</th>
                  <th rowspan="6">BRK.NUT</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Press-1</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.press_1_whl_nut"
                      :rules="[requiredRange('press_1_whl_nut')]"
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
                      v-model="DailyProcessControlReportForm.press_1_fibre"
                      :rules="[requiredRange('press_1_fibre')]"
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
                      v-model="DailyProcessControlReportForm.press_1_brk_nut"
                      :rules="[requiredRange('press_1_brk_nut')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press-2</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.press_2_whl_nut"
                      :rules="[requiredRange('press_2_whl_nut')]"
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
                      v-model="DailyProcessControlReportForm.press_2_fibre"
                      :rules="[requiredRange('press_2_fibre')]"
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
                      v-model="DailyProcessControlReportForm.press_2_brk_nut"
                      :rules="[requiredRange('press_2_brk_nut')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press-3</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.press_3_whl_nut"
                      :rules="[requiredRange('press_3_whl_nut')]"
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
                      v-model="DailyProcessControlReportForm.press_3_fibre"
                      :rules="[requiredRange('press_3_fibre')]"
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
                      v-model="DailyProcessControlReportForm.press_3_brk_nut"
                      :rules="[requiredRange('press_3_brk_nut')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press-4</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.press_4_whl_nut"
                      :rules="[requiredRange('press_4_whl_nut')]"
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
                      v-model="DailyProcessControlReportForm.press_4_fibre"
                      :rules="[requiredRange('press_4_fibre')]"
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
                        DailyProcessControlReportForm.press_4_brk_nut
                      "
                      :rules="[requiredRange('press_4_brk_nut')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press-5</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.press_5_whl_nut"
                      :rules="[requiredRange('press_5_whl_nut')]"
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
                      v-model="DailyProcessControlReportForm.press_5_fibre"
                      :rules="[requiredRange('press_5_fibre')]"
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
                      v-model="DailyProcessControlReportForm.press_5_brk_nut"
                      :rules="[requiredRange('press_5_brk_nut')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Press-6</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="DailyProcessControlReportForm.press_6_whl_nut"
                      :rules="[requiredRange('press_6_whl_nut')]"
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
                      v-model="DailyProcessControlReportForm.press_6_fibre"
                      :rules="[requiredRange('press_6_fibre')]"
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
                      v-model="DailyProcessControlReportForm.press_6_brk_nut"
                      :rules="[requiredRange('press_6_brk_nut')]"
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
          <p class="text-center q-mt-sm">HYDROCYCLONE ANALYSIS</p>
        </div>
        <div class="">
          <div class="flex flex-center">
            <div class="input-feilds q-ml-md q-mt-md">
              <table class="long-feilds">
                <thead>
                  <tr>
                    <th colspan="1">WET SHELL</th>
                    <th></th>
                    <th colspan="1">WET KERNEL</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Whoe Ker %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="
                          DailyProcessControlReportForm.wet_shell_whoe_ker
                        "
                        :rules="[requiredRange('wet_shell_whoe_ker')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                    </td>
                    <td>Shell %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="DailyProcessControlReportForm.wet_kernel_shell"
                        :rules="[requiredRange('wet_kernel_shell')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>Broken Ker %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="
                          DailyProcessControlReportForm.wet_shell_broken_ker
                        "
                        :rules="[requiredRange('wet_shell_broken_ker')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                    </td>
                    <td>Dirt %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="DailyProcessControlReportForm.wet_kernel_dirt"
                        :rules="[requiredRange('wet_kernel_dirt')]"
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
        </div>

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">KERNEL LOSS IN LTDS NO.1</p>
        </div>
        <div class="">
          <div class="flex flex-center">
            <div class="input-feilds q-ml-md q-mt-md">
              <table class="long-feilds">
                <thead></thead>
                <tbody>
                  <tr>
                    <td>Whoe Ker %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="
                          DailyProcessControlReportForm.kernel_loss_in_ltds_no_1_whoe_ker
                        "
                        :rules="[requiredRange('whoe_ker')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                    </td>
                    <td>Broken Ker %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="
                          DailyProcessControlReportForm.kernel_loss_in_ltds_no_1_broken_ker
                        "
                        :rules="[requiredRange('broken_ker')]"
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
        </div>

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">KERNEL LOSS IN LTDS NO.2</p>
        </div>
        <div class="">
          <div class="flex flex-center">
            <div class="input-feilds q-ml-md q-mt-md">
              <table class="long-feilds">
                <thead></thead>
                <tbody>
                  <tr>
                    <td>Whoe Ker %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="
                          DailyProcessControlReportForm.kernel_loss_in_ltds_no_2_whoe_ker
                        "
                        :rules="[requiredRange('whoe_ker')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                    </td>
                    <td>Broken Ker %</td>
                    <td>
                      <q-input
                        style=""
                        dense
                        v-model="
                          DailyProcessControlReportForm.kernel_loss_in_ltds_no_2_broken_ker
                        "
                        :rules="[requiredRange('broken_ker')]"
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
        </div>

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">NUT CRACKER ANALYSIS(Section-A)</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th rowspan="6">SAMPLE</th>
                  <th rowspan="6">No.1</th>
                  <th rowspan="6">No.2</th>
                  <th rowspan="6">No.3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Uncracked Nut %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_uncracked_nut_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_uncracked_nut_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_uncracked_nut_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_uncracked_nut_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_uncracked_nut_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_uncracked_nut_no_3'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>1/2 Cracked Nut %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_cracked_nut_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_cracked_nut_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_cracked_nut_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_cracked_nut_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_cracked_nut_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_cracked_nut_no_3'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Broken Kernel %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_broken_kernel_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_broken_kernel_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_broken_kernel_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_broken_kernel_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_broken_kernel_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_broken_kernel_no_3'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Cracking Efficiency %</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_cracking_efficiency_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_cracking_efficiency_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_cracking_efficiency_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_cracking_efficiency_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_a_cracking_efficiency_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_a_cracking_efficiency_no_3'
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

        <!-- <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">NUT CRACKER ANALYSIS(Section-B)</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th rowspan="6">SAMPLE</th>
                  <th rowspan="6">No.1</th>
                  <th rowspan="6">No.2</th>
                  <th rowspan="6">No.3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Uncracked Nut %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_uncracked_nut_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_uncracked_nut_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_uncracked_nut_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_uncracked_nut_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_uncracked_nut_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_uncracked_nut_no_3'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>1/2 Cracked Nut %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_cracked_nut_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_cracked_nut_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_cracked_nut_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_cracked_nut_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_cracked_nut_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_cracked_nut_no_3'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Broken Kernel %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_broken_kernel_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_broken_kernel_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_broken_kernel_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_broken_kernel_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_broken_kernel_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_broken_kernel_no_3'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Cracking Efficiency %</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_cracking_efficiency_no_1
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_cracking_efficiency_no_1'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_cracking_efficiency_no_2
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_cracking_efficiency_no_2'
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
                        DailyProcessControlReportForm.nut_cracker_analysis_section_b_cracking_efficiency_no_3
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_cracking_efficiency_no_3'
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
        </div> -->
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">KERNEL LOSS IN FIBRE CYCLONE</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <tbody>
                <tr>
                  <td>Whole Ker %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.kernel_loss_in_fibre_cyclone_whole_ker
                      "
                      :rules="[
                        requiredRange('kernel_loss_in_fibre_cyclone_whole_ker'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>Broken Ker %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.kernel_loss_in_fibre_cyclone_broken_ker
                      "
                      :rules="[
                        requiredRange(
                          'kernel_loss_in_fibre_cyclone_broken_ker'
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
          <p class="text-center q-mt-sm">CRUDE PALM OIL QUALITY</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th rowspan="6">SAMPLE</th>
                  <th rowspan="6">FFA %</th>
                  <th rowspan="6">VM %</th>
                  <th rowspan="6">IMPURITIES %</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Bef. Purifier</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_bef_purifier_ffa
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_bef_purifier_ffa'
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_bef_purifier_vm
                      "
                      :rules="[
                        requiredRange(
                          'nut_cracker_analysis_section_b_uncracked_nut_no_2'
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_bef_purifier_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_bef_purifier_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Aft.Purifier</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_aft_purifier_ffa
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_aft_purifier_ffa'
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_aft_purifier_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_aft_purifier_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_aft_purifier_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_aft_purifier_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Aft. ViDryer</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_aft_vidryer_ffa
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_aft_vidryer_ffa'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_aft_vidryer_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_aft_vidryer_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_aft_vidryer_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_aft_vidryer_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>CPO TANK-1</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_1_ffa
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_1_ffa'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_1_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_1_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_1_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_cpo_tank_1_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>CPO TANK-2</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_2_ffa
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_2_ffa'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_2_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_2_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_2_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_cpo_tank_2_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>CPO TANK-3</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_3_ffa
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_3_ffa'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_3_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_3_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_3_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_cpo_tank_3_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>CPO TANK-4</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_4_ffa
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_4_ffa'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_4_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_4_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_4_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_cpo_tank_4_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>CPO TANK-5</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_5_ffa
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_5_ffa'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_5_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_5_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_5_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_cpo_tank_5_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>CPO TANK-6</td>

                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_6_ffa
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_6_ffa'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_6_vm
                      "
                      :rules="[
                        requiredRange('crude_palm_oil_quality_cpo_tank_6_vm'),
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_cpo_tank_6_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_cpo_tank_6_impurities'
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
          <p class="text-center q-mt-sm">DRY KERNEL QUALITY</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <tbody>
                <tr>
                  <td>Whole Kernel %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_whole_kernel
                      "
                      :rules="[
                        requiredRange('dry_kernel_quality_whole_kernel'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Broken Kernel %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_broken_kernel
                      "
                      :rules="[
                        requiredRange('dry_kernel_quality_broken_kernel'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Uncracked Nut %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_uncracked_nut
                      "
                      :rules="[
                        requiredRange('dry_kernel_quality_uncracked_nut'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>1/2 Cracked Nut %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_cracked_nut
                      "
                      :rules="[requiredRange('dry_kernel_quality_cracked_nut')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Free Shell %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_free_shell
                      "
                      :rules="[requiredRange('dry_kernel_quality_free_shell')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Moisture %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_moisture
                      "
                      :rules="[requiredRange('dry_kernel_quality_moisture')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Shell %(from 1/2 Cracked and Uncracked)</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_shell
                      "
                      :rules="[requiredRange('dry_kernel_quality_shell')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Total Shell + Dirt(%)</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_total_shell_dirt
                      "
                      :rules="[
                        requiredRange('dry_kernel_quality_total_shell_dirt'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Oil Content(%)</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.dry_kernel_quality_oil_content
                      "
                      :rules="[requiredRange('dry_kernel_quality_oil_content')]"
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
          <p class="text-center q-mt-sm">CRUD PALM KERNEL OIL QUALITY</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th rowspan="6">SAMPLE</th>
                  <th rowspan="6">FFA%</th>
                  <th rowspan="6">VM%</th>
                  <th rowspan="6">IMPURITIES %</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aft.PLF</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crud_palm_kernel_oil_quality_aft_plf_ffa
                      "
                      :rules="[
                        requiredRange(
                          'crud_palm_kernel_oil_quality_aft_plf_ffa'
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
                        DailyProcessControlReportForm.crud_palm_kernel_oil_quality_aft_plf_vm
                      "
                      :rules="[
                        requiredRange(
                          'crud_palm_kernel_oil_quality_aft_plf_vm'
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
                        DailyProcessControlReportForm.crud_palm_kernel_oil_quality_aft_plf_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crud_palm_kernel_oil_quality_aft_plf_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Storage Tank-1</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_kernel_oil_quality_storage_tank_1_ffa
                      "
                      :rules="[
                        requiredRange(
                          'crud_palm_kernel_oil_quality_storage_tank_1_ffa'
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
                        DailyProcessControlReportForm.crude_palm_kernel_oil_quality_storage_tank_1_vm
                      "
                      :rules="[
                        requiredRange(
                          'crud_palm_kernel_oil_quality_storage_tank_1_vm'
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
                        DailyProcessControlReportForm.crude_palm_kernel_oil_quality_storage_tank_1_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crud_palm_kernel_oil_quality_storage_tank_1_impurities'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Storage Tank-2</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.crude_palm_oil_quality_storage_tank_2_ffa
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_storage_tank_2_ffa'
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_storage_tank_2_vm
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_storage_tank_2_vm'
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
                        DailyProcessControlReportForm.crude_palm_oil_quality_storage_tank_2_impurities
                      "
                      :rules="[
                        requiredRange(
                          'crude_palm_oil_quality_storage_tank_2_impurities'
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
          <p class="text-center q-mt-sm">PALM KERNEL CAKE QUALITY</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <tbody>
                <tr>
                  <td>Moisture %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.palm_kernel_cake_quality_moisture
                      "
                      :rules="[
                        requiredRange('palm_kernel_cake_quality_moisture'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>Oil Content %</td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        DailyProcessControlReportForm.palm_kernel_cake_quality_oil_content
                      "
                      :rules="[
                        requiredRange('palm_kernel_cake_quality_content'),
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

        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <span class="input-text" style="width: 100px">Remarks: </span
            ><q-input
              outlined
              dense
              v-model="DailyProcessControlReportForm.remarks"
              type="textarea"
              float-label="Textarea"
              :max-height="10"
              :min-rows="2"
              style="width: 80%; margin-left: 38px"
            />
          </div>
        </div>

        <div class="btns">
          <q-btn
            @click="DailyProcessControlReportLogOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="DailyProcessControlReportLogOnReset"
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

            <div class="text-h6">Manual Daily Process Control Report Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/DailyProcessControlReport.pdf"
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
  name: "DailyProcessControlReportLog",
  data() {
    return {
      ...validations,
      shift: "",
      date: "",
      options: ["Shift 1", "Shift 2", "Shift 3"],
      time: new Date().toLocaleTimeString(),

      DailyProcessControlReportForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        dateTime: "",
        press_cake_fibre_no_1_oil: "",
        press_cake_fibre_no_1_vm: "",
        press_cake_fibre_no_1_nos: "",
        press_cake_fibre_no_1_oil_nos: "",
        press_cake_fibre_no_1_oil_dm: "",

        press_cake_fibre_no_2_oil: "",
        press_cake_fibre_no_2_vm: "",
        press_cake_fibre_no_2_nos: "",
        press_cake_fibre_no_2_oil_nos: "",
        press_cake_fibre_no_2_oil_dm: "",

        press_cake_fibre_no_3_oil: "",
        press_cake_fibre_no_3_vm: "",
        press_cake_fibre_no_3_nos: "",
        press_cake_fibre_no_3_oil_nos: "",
        press_cake_fibre_no_3_oil_dm: "",

        press_cake_fibre_no_4_oil: "",
        press_cake_fibre_no_4_vm: "",
        press_cake_fibre_no_4_nos: "",
        press_cake_fibre_no_4_oil_nos: "",
        press_cake_fibre_no_4_oil_dm: "",

        press_cake_fibre_no_5_oil: "",
        press_cake_fibre_no_5_vm: "",
        press_cake_fibre_no_5_nos: "",
        press_cake_fibre_no_5_oil_nos: "",
        press_cake_fibre_no_5_oil_dm: "",

        press_cake_fibre_no_6_oil: "",
        press_cake_fibre_no_6_vm: "",
        press_cake_fibre_no_6_nos: "",
        press_cake_fibre_no_6_oil_nos: "",
        press_cake_fibre_no_6_oil_dm: "",

        sludge_bef_decanter_oil: "",
        sludge_bef_decanter_vm: "",
        sludge_bef_decanter_nos: "",
        sludge_bef_decanter_oil_dm: "",
        sludge_bef_decanter_oil_nos: "",

        sludge_ex_decanter_oil: "",
        sludge_ex_decanter_vm: "",
        sludge_ex_decanter_nos: "",
        sludge_ex_decanter_oil_dm: "",
        sludge_ex_decanter_oil_nos: "",

        solid_ex_decanter_oil: "",
        solid_ex_decanter_vm: "",
        solid_ex_decanter_nos: "",
        solid_ex_decanter_oil_dm: "",
        solid_ex_decanter_oil_nos: "",

        condensate_water_oil: "",
        condensate_water_vm: "",
        condensate_water_nos: "",
        condensate_water_oil_dm: "",
        condensate_water_oil_nos: "",

        empty_bunches_oil: "",
        empty_bunches_vm: "",
        empty_bunches_nos: "",
        empty_bunches_oil_dm: "",
        empty_bunches_oil_nos: "",

        sharedded_fibre_oil: "",
        sharedded_fibre_vm: "",
        sharedded_fibre_nos: "",
        sharedded_fibre_oil_dm: "",
        sharedded_fibre_oil_nos: "",

        effulent_oil: "",
        effulent_vm: "",
        effulent_nos: "",
        effulent_oil_dm: "",
        effulent_oil_nos: "",

        palm_nut_shell_oil: "",
        palm_nut_shell_vm: "",
        palm_nut_shell_nos: "",
        palm_nut_shell_oil_dm: "",
        palm_nut_shell_oil_nos: "",

        fruits_lets_in_stripped_bunches: "",
        unstripped_bunches: "",

        press_1_whl_nut: "",
        press_1_fibre: "",
        press_1_brk_nut: "",

        press_2_whl_nut: "",
        press_2_fibre: "",
        press_2_brk_nut: "",

        press_3_whl_nut: "",
        press_3_fibre: "",
        press_3_brk_nut: "",

        press_4_whl_nut: "",
        press_4_fibre: "",
        press_4_brk_nut: "",

        press_5_whl_nut: "",
        press_5_fibre: "",
        press_5_brk_nut: "",

        press_6_whl_nut: "",
        press_6_fibre: "",
        press_6_brk_nut: "",

        wet_shell_whoe_ker: "",
        wet_shell_broken_ker: "",
        wet_kernel_shell: "",
        wet_kernel_dirt: "",

        kernel_loss_in_ltds_no_1_whoe_ker: "",
        kernel_loss_in_ltds_no_1_broken_ker: "",

        kernel_loss_in_ltds_no_2_whoe_ker: "",
        kernel_loss_in_ltds_no_2_broken_ker: "",

        nut_cracker_analysis_section_a_uncracked_nut_no_1: "",
        nut_cracker_analysis_section_a_uncracked_nut_no_2: "",
        nut_cracker_analysis_section_a_uncracked_nut_no_3: "",

        nut_cracker_analysis_section_a_cracked_nut_no_1: "",
        nut_cracker_analysis_section_a_cracked_nut_no_2: "",
        nut_cracker_analysis_section_a_cracked_nut_no_3: "",

        nut_cracker_analysis_section_a_broken_kernel_no_1: "",
        nut_cracker_analysis_section_a_broken_kernel_no_2: "",
        nut_cracker_analysis_section_a_broken_kernel_no_3: "",

        nut_cracker_analysis_section_a_cracking_efficiency_no_1: "",
        nut_cracker_analysis_section_a_cracking_efficiency_no_2: "",
        nut_cracker_analysis_section_a_cracking_efficiency_no_3: "",


        nut_cracker_analysis_section_b_uncracked_nut_no_1: "",
  nut_cracker_analysis_section_b_uncracked_nut_no_2: "",
  nut_cracker_analysis_section_b_uncracked_nut_no_3: "",

  nut_cracker_analysis_section_b_cracked_nut_no_1: "",
  nut_cracker_analysis_section_b_cracked_nut_no_2: "",
  nut_cracker_analysis_section_b_cracked_nut_no_3: "",

  nut_cracker_analysis_section_b_broken_kernel_no_1: "",
  nut_cracker_analysis_section_b_broken_kernel_no_2: "",
  nut_cracker_analysis_section_b_broken_kernel_no_3: "",

        kernel_loss_in_fibre_cyclone_whole_ker: "",
        kernel_loss_in_fibre_cyclone_broken_ker: "",

        crude_palm_oil_quality_bef_purifier_ffa: "",
        crude_palm_oil_quality_bef_purifier_vm: "",
        crude_palm_oil_quality_bef_purifier_impurities: "",

        crude_palm_oil_quality_aft_purifier_ffa: "",
        crude_palm_oil_quality_aft_purifier_vm: "",
        crude_palm_oil_quality_aft_purifier_impurities: "",

        crude_palm_oil_quality_aft_vidryer_ffa: "",
        crude_palm_oil_quality_aft_vidryer_vm: "",
        crude_palm_oil_quality_aft_vidryer_impurities: "",

        crude_palm_oil_quality_cpo_tank_1_ffa: "",
        crude_palm_oil_quality_cpo_tank_1_vm: "",
        crude_palm_oil_quality_cpo_tank_1_impurities: "",

        crude_palm_oil_quality_cpo_tank_2_ffa: "",
        crude_palm_oil_quality_cpo_tank_2_vm: "",
        crude_palm_oil_quality_cpo_tank_2_impurities: "",

        crude_palm_oil_quality_cpo_tank_3_ffa: "",
        crude_palm_oil_quality_cpo_tank_3_vm: "",
        crude_palm_oil_quality_cpo_tank_3_impurities: "",

        crude_palm_oil_quality_cpo_tank_4_ffa: "",
        crude_palm_oil_quality_cpo_tank_4_vm: "",
        crude_palm_oil_quality_cpo_tank_4_impurities: "",

        crude_palm_oil_quality_cpo_tank_5_ffa: "",
        crude_palm_oil_quality_cpo_tank_5_vm: "",
        crude_palm_oil_quality_cpo_tank_5_impurities: "",

        crude_palm_oil_quality_cpo_tank_6_ffa: "",
        crude_palm_oil_quality_cpo_tank_6_vm: "",
        crude_palm_oil_quality_cpo_tank_6_impurities: "",

        dry_kernel_quality_whole_kernel: "",
        dry_kernel_quality_broken_kernel: "",
        dry_kernel_quality_uncracked_nut: "",
        dry_kernel_quality_cracked_nut: "",
        dry_kernel_quality_free_shell: "",
        dry_kernel_quality_moisture: "",
        dry_kernel_quality_shell: "",
        dry_kernel_quality_total_shell_dirt: "",
        dry_kernel_quality_oil_content: "",

        crude_palm_kernel_oil_quality_storage_tank_1_ffa: "",
        crude_palm_kernel_oil_quality_storage_tank_1_vm: "",
        crude_palm_kernel_oil_quality_storage_tank_1_impurities: "",

        crude_palm_oil_quality_storage_tank_2_ffa: "",
        crude_palm_oil_quality_storage_tank_2_vm: "",
        crude_palm_oil_quality_storage_tank_2_impurities: "",

        palm_kernel_cake_quality_moisture: "",
        palm_kernel_cake_quality_oil_content: "",
        remarks: "",
      },
      maximizedToggle: true,
      visible: false,
      small: false,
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
    this.startClock();
  },
  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncDailyProcessControlFormData"]),

    showTimePicker() {
      this.$refs.timePopup.show();
    },

    showTimePicker1() {
      this.$refs.timePopup1.show();
    },
    showTimePicker2() {
      this.$refs.timePopup2.show();
    },
    async syncKernelStationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncKernelStationFormData();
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
      this.DailyProcessControlReportForm.dateTime = this.getCurrentTime(); // Set initial time
      setInterval(() => {
        this.DailyProcessControlReportForm.dateTime = this.getCurrentTime(); // Update time every second
      }, 1000);
    },

    async DailyProcessControlReportLogOnSubmit() {
      let userDetailsData = JSON.parse(localStorage.getItem("userDetails"));
      const TotalDailyProcessControlReportLogDetails={...userDetailsData,...this.DailyProcessControlReportForm}
      const validate = await this.$refs.dailyProcessForm.validate();

      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/dailyProcessControlEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(TotalDailyProcessControlReportLogDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ Daily Process Control Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.DailyProcessControlReportLogOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ Daily Process Control Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                 this.DailyProcessControlReportLogOnReset();
              }
            } else {
              this.DailyProcessControlDataSaveToIndexedDB(TotalDailyProcessControlReportLogDetails);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
             this.DailyProcessControlReportLogOnReset();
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

    DailyProcessControlReportLogOnReset() {
      this.DailyProcessControlReportForm = {
        press_cake_fibre_no_1_oil: "",
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),

        press_cake_fibre_no_1_vm: "",
        press_cake_fibre_no_1_nos: "",
        press_cake_fibre_no_1_oil_nos: "",
        press_cake_fibre_no_1_oil_dm: "",

        press_cake_fibre_no_2_oil: "",
        press_cake_fibre_no_2_vm: "",
        press_cake_fibre_no_2_nos: "",
        press_cake_fibre_no_2_oil_nos: "",
        press_cake_fibre_no_2_oil_dm: "",

        press_cake_fibre_no_3_oil: "",
        press_cake_fibre_no_3_vm: "",
        press_cake_fibre_no_3_nos: "",
        press_cake_fibre_no_3_oil_nos: "",
        press_cake_fibre_no_3_oil_dm: "",

        press_cake_fibre_no_4_oil: "",
        press_cake_fibre_no_4_vm: "",
        press_cake_fibre_no_4_nos: "",
        press_cake_fibre_no_4_oil_nos: "",
        press_cake_fibre_no_4_oil_dm: "",

        press_cake_fibre_no_5_oil: "",
        press_cake_fibre_no_5_vm: "",
        press_cake_fibre_no_5_nos: "",
        press_cake_fibre_no_5_oil_nos: "",
        press_cake_fibre_no_5_oil_dm: "",

        press_cake_fibre_no_6_oil: "",
        press_cake_fibre_no_6_vm: "",
        press_cake_fibre_no_6_nos: "",
        press_cake_fibre_no_6_oil_nos: "",
        press_cake_fibre_no_6_oil_dm: "",

        sludge_bef_decanter_oil: "",
        sludge_bef_decanter_vm: "",
        sludge_bef_decanter_nos: "",
        sludge_bef_decanter_oil_dm: "",
        sludge_bef_decanter_oil_nos: "",

        sludge_ex_decanter_oil: "",
        sludge_ex_decanter_vm: "",
        sludge_ex_decanter_nos: "",
        sludge_ex_decanter_oil_dm: "",
        sludge_ex_decanter_oil_nos: "",

        solid_ex_decanter_oil: "",
        solid_ex_decanter_vm: "",
        solid_ex_decanter_nos: "",
        solid_ex_decanter_oil_dm: "",
        solid_ex_decanter_oil_nos: "",

        condensate_water_oil: "",
        condensate_water_vm: "",
        condensate_water_nos: "",
        condensate_water_oil_dm: "",
        condensate_water_oil_nos: "",

        empty_bunches_oil: "",
        empty_bunches_vm: "",
        empty_bunches_nos: "",
        empty_bunches_oil_dm: "",
        empty_bunches_oil_nos: "",

        sharedded_fibre_oil: "",
        sharedded_fibre_vm: "",
        sharedded_fibre_nos: "",
        sharedded_fibre_oil_dm: "",
        sharedded_fibre_oil_nos: "",

        effulent_oil: "",
        effulent_vm: "",
        effulent_nos: "",
        effulent_oil_dm: "",
        effulent_oil_nos: "",

        palm_nut_shell_oil: "",
        palm_nut_shell_vm: "",
        palm_nut_shell_nos: "",
        palm_nut_shell_oil_dm: "",
        palm_nut_shell_oil_nos: "",

        fruits_lets_in_stripped_bunches: "",
        unstripped_bunches: "",

        press_1_whl_nut: "",
        press_1_fibre: "",
        press_1_brk_nut: "",

        press_2_whl_nut: "",
        press_2_fibre: "",
        press_2_brk_nut: "",

        press_3_whl_nut: "",
        press_3_fibre: "",
        press_3_brk_nut: "",

        press_4_whl_nut: "",
        press_4_fibre: "",
        press_4_brk_nut: "",

        press_5_whl_nut: "",
        press_5_fibre: "",
        press_5_brk_nut: "",

        press_6_whl_nut: "",
        press_6_fibre: "",
        press_6_brk_nut: "",

        wet_shell_whoe_ker: "",
        wet_shell_broken_ker: "",
        wet_kernel_shell: "",
        wet_kernel_dirt: "",

        kernel_loss_in_ltds_no_1_whoe_ker: "",
        kernel_loss_in_ltds_no_1_broken_ker: "",

        kernel_loss_in_ltds_no_2_whoe_ker: "",
        kernel_loss_in_ltds_no_2_broken_ker: "",

        nut_cracker_analysis_section_a_uncracked_nut_no_1: "",
        nut_cracker_analysis_section_a_uncracked_nut_no_2: "",
        nut_cracker_analysis_section_a_uncracked_nut_no_3: "",

        nut_cracker_analysis_section_a_cracked_nut_no_1: "",
        nut_cracker_analysis_section_a_cracked_nut_no_2: "",
        nut_cracker_analysis_section_a_cracked_nut_no_3: "",

        nut_cracker_analysis_section_a_broken_kernel_no_1: "",
        nut_cracker_analysis_section_a_broken_kernel_no_2: "",
        nut_cracker_analysis_section_a_broken_kernel_no_3: "",

        nut_cracker_analysis_section_a_cracking_efficiency_no_1: "",
        nut_cracker_analysis_section_a_cracking_efficiency_no_2: "",
        nut_cracker_analysis_section_a_cracking_efficiency_no_3: "",

        kernel_loss_in_fibre_cyclone_whole_ker: "",
        kernel_loss_in_fibre_cyclone_broken_ker: "",

        crude_palm_oil_quality_bef_purifier_ffa: "",
        crude_palm_oil_quality_bef_purifier_vm: "",
        crude_palm_oil_quality_bef_purifier_impurities: "",

        crude_palm_oil_quality_aft_purifier_ffa: "",
        crude_palm_oil_quality_aft_purifier_vm: "",
        crude_palm_oil_quality_aft_purifier_impurities: "",

        crude_palm_oil_quality_aft_vidryer_ffa: "",
        crude_palm_oil_quality_aft_vidryer_vm: "",
        crude_palm_oil_quality_aft_vidryer_impurities: "",

        crude_palm_oil_quality_cpo_tank_1_ffa: "",
        crude_palm_oil_quality_cpo_tank_1_vm: "",
        crude_palm_oil_quality_cpo_tank_1_impurities: "",

        crude_palm_oil_quality_cpo_tank_2_ffa: "",
        crude_palm_oil_quality_cpo_tank_2_vm: "",
        crude_palm_oil_quality_cpo_tank_2_impurities: "",

        crude_palm_oil_quality_cpo_tank_3_ffa: "",
        crude_palm_oil_quality_cpo_tank_3_vm: "",
        crude_palm_oil_quality_cpo_tank_3_impurities: "",

        crude_palm_oil_quality_cpo_tank_4_ffa: "",
        crude_palm_oil_quality_cpo_tank_4_vm: "",
        crude_palm_oil_quality_cpo_tank_4_impurities: "",

        crude_palm_oil_quality_cpo_tank_5_ffa: "",
        crude_palm_oil_quality_cpo_tank_5_vm: "",
        crude_palm_oil_quality_cpo_tank_5_impurities: "",

        crude_palm_oil_quality_cpo_tank_6_ffa: "",
        crude_palm_oil_quality_cpo_tank_6_vm: "",
        crude_palm_oil_quality_cpo_tank_6_impurities: "",

        dry_kernel_quality_whole_kernel: "",
        dry_kernel_quality_broken_kernel: "",
        dry_kernel_quality_uncracked_nut: "",
        dry_kernel_quality_cracked_nut: "",
        dry_kernel_quality_free_shell: "",
        dry_kernel_quality_moisture: "",
        dry_kernel_quality_shell: "",
        dry_kernel_quality_total_shell_dirt: "",
        dry_kernel_quality_oil_content: "",

        crude_palm_kernel_oil_quality_storage_tank_1_ffa: "",
        crude_palm_kernel_oil_quality_storage_tank_1_vm: "",
        crude_palm_kernel_oil_quality_storage_tank_1_impurities: "",

        crude_palm_oil_quality_storage_tank_2_ffa: "",
        crude_palm_oil_quality_storage_tank_2_vm: "",
        crude_palm_oil_quality_storage_tank_2_impurities: "",

        palm_kernel_cake_quality_moisture: "",
        palm_kernel_cake_quality_oil_content: "",
        remarks: "",

      };
      this.$nextTick(()=>{
          this.$refs.dailyProcessForm.resetValidation()
        })
    },

    DailyProcessControlDataSaveToIndexedDB(data) {
      const transactionDailyProcessControl = this.db.transaction(
        ["dailyProcessControlFormData"],
        "readwrite"
      );
      const objectStore = transactionDailyProcessControl.objectStore("dailyProcessControlFormData");
      objectStore.add(data);

      transactionDailyProcessControl.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionDailyProcessControl.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.DailyProcessControlReportLogOnReset();
    },


   async syncDailyProcessControlReportData(){
    if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncDailyProcessControlFormData();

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
<style>
.custom-input {
  height: 360px;
  /* Adjust the height as needed */
  margin: 4px 0;
}
</style>
