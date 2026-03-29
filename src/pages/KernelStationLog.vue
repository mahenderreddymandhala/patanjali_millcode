<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        KERNEL STATION LOG SHEET
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncKernelStationData()"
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
      <q-form ref="kernelForm" class="BlFrm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Unit : </span>
              <q-select
                outlined
                dense
                style="width: 100%; margin-bottom: 20px"
                v-model="kernelStationForm[`UNIT`]"
                label="Unit"
                :options="unit_options"
                :rules="[required('unit')]"
              />
            </div>

            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Shift : </span
              ><q-select
                outlined
                dense
                style="width: 100%"
                v-model="kernelStationForm[`shift`]"
                :options="options"
                label="Shift"
                :rules="[required('shift')]"
              />
            </div>
          </div>
          <div class="line-tr"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="kernelStationForm[`date`]"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="kernelStationForm[`date`]">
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
              <span class="input-text input-text-bl-frm">Time : </span>
              <q-input
                outlined
                dense
                style="width: 55%; margin-bottom: 20px"
                v-model="kernelStationForm[`time`]"
                label="Time"
                :rules="[required('Time')]"
              >
              </q-input>
            </div>
          </div>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="1">De-stoner fan</th>
                  <th colspan="1">LTD Fan-1</th>
                  <th colspan="1">LTD Fan-2</th>
                  <th colspan="1">Shell tm.fan</th>
                </tr>
                <tr>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Amps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="kernelStationForm[`de_stoner_fan_amps`]"
                      :rules="[requiredRange('DeStonerfanAmps')]"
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
                      v-model="kernelStationForm[`ltds_fan1_amps`]"
                      :rules="[requiredRange('ltds_fan1_amps')]"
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
                      v-model="kernelStationForm[`ltds_fan2_amps`]"
                      :rules="[requiredRange('ltds_fan2_amps')]"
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
                      v-model="kernelStationForm[`shell_trn_fan`]"
                      :rules="[requiredRange('shell_trn_fan')]"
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
          <p class="text-center q-mt-sm">HYD CYCL PUMP</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">Hyd.Cycl.pump-1</th>
                </tr>
                <tr>
                  <th>Pressure</th>
                  <th>Amps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="kernelStationForm[`hyd_cycl_pump1_pressure`]"
                      :rules="[requiredRange('hyd_cycl_pump1_pressure')]"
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
                      v-model="kernelStationForm[`hyd_cycl_pump1_amps`]"
                      :rules="[requiredRange('hyd_cycl_pump1_amps')]"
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
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">Hyd.Cycl.pump-2</th>
                </tr>
                <tr>
                  <th>Pressure</th>
                  <th>Amps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="kernelStationForm[`hyd_cycl_pump2_pressure`]"
                      :rules="[requiredRange('hyd_cycl_pump2_pressure')]"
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
                      v-model="kernelStationForm[`hyd_cycl_pump2_amps`]"
                      :rules="[requiredRange('hyd_cycl_pump2_amps')]"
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
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">Hyd.Cycl.pump-3</th>
                </tr>
                <tr>
                  <th>Pressure</th>
                  <th>Amps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="kernelStationForm[`hyd_cycl_pump3_pressure`]"
                      :rules="[requiredRange('hyd_cycl_pump3_pressure')]"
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
                      v-model="kernelStationForm[`hyd_cycl_pump3_amps`]"
                      :rules="[requiredRange('hyd_cycl_pump3_amps')]"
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
          <p class="text-center q-mt-sm">RIPPLE MILL/DRIER</p>
        </div>
        <div class="">
          <div class="flex flex-center">
            <div class="input-feilds q-ml-md q-mt-md">
              <table class="long-feilds">
                <thead>
                  <tr>
                    <th colspan="1">Ripple mill-1</th>
                    <th colspan="1">Ripple mill-2</th>
                    <th colspan="1">Ripple mill-3</th>
                  </tr>
                  <tr>
                    <th>Amps</th>
                    <th>Amps</th>
                    <th>Amps</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <q-input
                        style="width: 100px"
                        dense
                        v-model="kernelStationForm[`ripple_mill1_amps`]"
                        :rules="[requiredRange('ripple_mill1_amps')]"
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
                        v-model="kernelStationForm[`ripple_mill2_amps`]"
                        :rules="[requiredRange('ripple_mill2_amps')]"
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
                        v-model="kernelStationForm[`ripple_mill3_amps`]"
                        :rules="[requiredRange('ripple_mill3_amps')]"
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
            <div class="input-feilds q-ml-md q-mt-md">
              <table class="long-feilds">
                <thead>
                  <tr>
                    <th colspan="1">Drier-1</th>
                    <th colspan="1">Drier-2</th>
                    <th colspan="1">Drier-3</th>
                  </tr>
                  <tr>
                    <th>Temp.</th>
                    <th>Temp.</th>
                    <th>Temp.</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <q-input
                        style="width: 100px"
                        dense
                        v-model="kernelStationForm[`drier1_temp`]"
                        :rules="[requiredRange('drier1_temp')]"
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
                        v-model="kernelStationForm[`drier2_temp`]"
                        :rules="[requiredRange('drier2_temp')]"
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
                        v-model="kernelStationForm[`drier3_temp`]"
                        :rules="[requiredRange('drier3_temp')]"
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
            <div class="input-feilds q-ml-md q-mt-md">
              <table class="long-feilds">
                <thead>
                  <tr>
                    <th colspan="1">Nut elev</th>
                    <th colspan="1">W.ker ele</th>
                    <th colspan="1">ker ele</th>
                    <th colspan="1">Conveyor</th>
                  </tr>
                  <tr>
                    <th>Amp</th>
                    <th>Amps</th>
                    <th>Amps</th>
                    <th>Amps</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <q-input
                        style="width: 100px"
                        dense
                        v-model="kernelStationForm[`nut_elev_amp`]"
                        :rules="[requiredRange('nut_elev_amp')]"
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
                        v-model="kernelStationForm[`w_ker_ele_amps`]"
                        :rules="[requiredRange('w.kerele')]"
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
                        v-model="kernelStationForm[`ker_ele_amps`]"
                        :rules="[requiredRange('kerele')]"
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
                        v-model="kernelStationForm[`conveyor_amps`]"
                        :rules="[requiredRange('hyd_cycl_pump3_amps')]"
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

        <div class="flex flex-center" style="margin-top: 20px">
          <table class="long-feilds" style="width: 800px">
            <thead>
              <tr>
                <th colspan="1">Sl. No.</th>
                <th colspan="1">Starting Time</th>
                <th colspan="1">Stopping Time</th>
                <th colspan="1">Total Hours</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>

                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Start Time"
                    dense
                    outlined
                    v-model="kernelStationForm.starting_time"
                    mask="time"
                    :rules="[required('field')]"
                    @click="showTimePicker1"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="timePopup1"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="kernelStationForm.starting_time"
                            @input="onTimeChange"
                          >
                            <div class="row items-center justify-end">
                              <q-btn
                                v-close-popup
                                label="Close"
                                color="primary"
                                flat
                              />
                            </div>
                          </q-time>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                </td>

                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Stop Time"
                    dense
                    outlined
                    v-model="kernelStationForm.stop_timing"
                    mask="time"
                    :rules="[required('field')]"
                    @click="showTimePicker2"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="timePopup2"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="kernelStationForm.stop_timing"
                            @input="onTimeChange"
                          >
                            <div class="row items-center justify-end">
                              <q-btn
                                v-close-popup
                                label="Close"
                                color="primary"
                                flat
                              />
                            </div>
                          </q-time>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>

                  <span
                    class="kernel_error_msg"
                    v-if="errorMessages[`kernel_error_msg1`]"
                    >{{ errorMessages[`kernel_error_msg1`] }}</span
                  >
                </td>
                <td>
                  <q-input
                    style="flex: 1; min-width: 100px; margin-right: 5px"
                    dense
                    v-model="kernelStationForm[`total_hours`]"
                    :rules="[requiredRange('Total Hours')]"
                    type="text"
                    outlined
                    label="Total Hours"
                    :min="0"
                    readonly
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div
          class="flex flex-center"
          style="margin-top: 20px; overflow-x: auto"
        >
          <table
            class="long-feilds"
            style="width: 100%; min-width: 300px; table-layout: auto"
          >
            <thead>
              <tr>
                <th colspan="3">Break down hours</th>
                <th rowspan="2">Reason / Rectification</th>
              </tr>
              <tr>
                <th>From</th>
                <th>To</th>
                <th>Hours</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      class="TwoTimeInpts"
                      style="flex: 1; min-width: 100px; margin-right: 5px"
                      label="From"
                      dense
                      outlined
                      v-model="kernelStationForm.break_down_hours_from"
                      mask="time"
                      @click="showTimePicker3"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="timePopup3"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="kernelStationForm.break_down_hours_from"
                              @input="onTimeChange"
                            >
                              <div class="row items-center justify-end">
                                <q-btn
                                  v-close-popup
                                  label="Close"
                                  color="primary"
                                  flat
                                />
                              </div>
                            </q-time>
                          </q-popup-proxy>
                        </q-icon>
                      </template>
                    </q-input>
                  </div>
                </td>
                <td>
                  <div>
                    <q-input
                      class="TwoTimeInpts"
                      label="To"
                      dense
                      outlined
                      style="flex: 1; min-width: 100px; margin-right: 5px"
                      v-model="kernelStationForm.break_down_hours_to"
                      mask="time"
                      @click="showTimePicker4"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="timePopup4"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="kernelStationForm.break_down_hours_to"
                              @input="onTimeChange"
                            >
                              <div class="row items-center justify-end">
                                <q-btn
                                  v-close-popup
                                  label="Close"
                                  color="primary"
                                  flat
                                />
                              </div>
                            </q-time>
                          </q-popup-proxy>
                        </q-icon>
                      </template>
                    </q-input>

                    <span
                      class="kernel_error_msg"
                      v-if="errorMessages[`kernel_error_msg2`]"
                      >{{ errorMessages[`kernel_error_msg2`] }}</span
                    >
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; min-width: 100px; margin-right: 5px"
                      dense
                      v-model="kernelStationForm[`break_down_hours`]"
                      type="text"
                      outlined
                      label="Total Hours"
                      :min="0"
                      readonly
                    />
                  </div>
                </td>
                <td>
                  <textarea
                    style="width: 100%"
                    v-model="kernelStationForm[`reason_or_rectification`]"
                  ></textarea>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          class="input-container"
          style="
            display: flex;
            gap: 20px;
            justify-content: center;
            margin-top: 22px;
          "
        >
          <!-- <div class="input-field">
            <span>Prepaid:</span>
            <q-input v-model="kernelStationForm[`prepaid`]" dense outlined />
          </div>
          <div class="input-field">
            <span>Checked:</span>
            <q-input v-model="kernelStationForm[`checked`]" dense outlined />
          </div>
          <div class="input-field">
            <span>Authorised:</span>
            <q-input v-model="kernelStationForm[`authorised`]" dense outlined />
          </div> -->
        </div>
        <div class="q-pa-md flex justify-end">
          <q-btn
            @click="addDetails"
            label="Add Details"
            color="primary"
            class="text-white"
            unelevated
            rounded
            size="md"
            icon="add"
          />
        </div>
        <div v-if="kernelStationForm.breakDownDetailsArray.length">
          <q-table
            :title="title1"
            style="font-family: verdana"
            :data="kernelStationForm.breakDownDetailsArray"
            :columns="breakDownDetailsColumns"
            dense
            :filter="filter"
            :pagination.sync="pagination"
            separator="cell"
            :grid="mode === 'grid'"
            wrap-cells
            :hide-header="mode === 'grid'"
          >
            <template v-slot:top-right="props">
              <q-input
                outlined
                dense
                debounce="300"
                v-model="filter"
                placeholder="Search"
                style="width: 20vw"
              >
                <template v-slot:append>
                  <q-icon name="search" />
                </template>
              </q-input>

              <q-btn
                flat
                round
                dense
                :icon="props.inFullscreen ? 'fullscreen_exit' : 'fullscreen'"
                @click="props.toggleFullscreen"
                v-if="mode === 'list'"
              >
                <q-tooltip :disable="$q.platform.is.mobile" v-close-popup
                  >{{
                    props.inFullscreen ? "Exit Fullscreen" : "Toggle Fullscreen"
                  }}
                </q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                dense
                :icon="mode === 'grid' ? 'list' : 'grid_on'"
                @click="
                  mode = mode === 'grid' ? 'list' : 'grid';
                  separator = mode === 'grid' ? 'none' : 'horizontal';
                "
                v-if="!props.inFullscreen"
              >
                <q-tooltip :disable="$q.platform.is.mobile" v-close-popup
                  >{{ mode === "grid" ? "List" : "Grid" }}
                </q-tooltip>
              </q-btn>
            </template>
            <template v-slot:body-cell-actions="props">
              <q-td :props="props">
                <q-btn
                  icon="delete"
                  color="negative"
                  flat
                  dense
                  @click="deleteBreakDownDetail(props.rowIndex)"
                >
                  <q-tooltip>Delete this entry</q-tooltip>
                </q-btn>
              </q-td>
            </template>
          </q-table>
        </div>
        <div class="btns">
          <q-btn
            @click="KernelStationLogOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="KernelStationLogOnReset"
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

            <div class="text-h6">Manual Kernel Station Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/KernelStationReport.pdf"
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
  name: "KernelStationLog",
  data() {
    return {
      ...validations,
      title1: "Break Down Details",
      pagination: {
        rowsPerPage: 0,
        page: 1,
      },
      breakDownDetailsColumns: [
        {
          align: "center",
          label: "S.No",
          field: "index",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },

        {
          align: "center",
          label: "Break Down Hours From",
          field: "break_down_hours_from",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },
        {
          align: "center",
          label: "Break Down Hours To",
          field: "break_down_hours_to",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },
        {
          align: "center",
          label: "Hours",
          field: "break_down_hours",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },
        {
          align: "center",
          label: "Reason/Rectification",
          field: "reason_or_rectification",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },

        {
          name: "actions",
          align: "center",
          label: "Delete",
          field: "actions",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },
      ],
      filter: "",
      mode: "list",
      shift: "",
      options: ["Shift A", "Shift B", "Shift C"],
      unit_options: ["I", "II"],
      time: new Date().toLocaleTimeString(),
      date: "",
      kernelStationForm: {
        shift: "",
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        breakDownDetailsArray: [],
        time: "",
        UNIT: "",
        de_stoner_fan_amps: "",
        ltds_fan1_amps: "",
        ltds_fan2_amps: "",
        shell_trn_fan: "",
        hyd_cycl_pump1_pressure: "",
        hyd_cycl_pump1_amps: "",
        hyd_cycl_pump2_pressure: "",
        hyd_cycl_pump2_amps: "",
        hyd_cycl_pump3_pressure: "",
        hyd_cycl_pump3_amps: "",
        ripple_mill1_amps: "",
        ripple_mill2_amps: "",
        ripple_mill3_amps: "",
        drier1_temp: "",
        drier2_temp: "",
        drier3_temp: "",
        nut_elev_amp: "",
        w_ker_ele_amps: "",
        ker_ele_amps: "",
        conveyor_amps: "",
        stop_timing: "",
        starting_time: "",
        total_hours: "",
        reason_or_rectification: "",
        // authorised: "",
        // checked: "",
        // prepaid: "",
        break_down_hours_from: "",
        break_down_hours_to: "",
        break_down_hours: "",
      },
      maximizedToggle: true,
      visible: false,
      small: false,
      showMillDoc: false,
      errorMessages: {
        kernel_error_msg1: "",
        kernel_error_msg2: "",
      },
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
  computed:{
    unaddedBreakdownDetailsExist() {
    return (
      this.kernelStationForm.breakDownTime !== '' ||
      this.kernelStationForm.breakDownDescription !== '' ||
      this.kernelStationForm.breakDownActionTaken !== ''
    );
  }
  },
  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncKernelStationFormData"]),

    onTimeChange() {
      // Call the time difference function whenever any of the inputs changes
      const startingTime = this.kernelStationForm.starting_time;
      const stoppingTime = this.kernelStationForm.stop_timing;
      const breakDownFromTime = this.kernelStationForm.break_down_hours_from;
      const breakDownToTime = this.kernelStationForm.break_down_hours_to;

      //if user select again total should be empty
      //it will run when I choose closing time only
      if (stoppingTime) this.kernelStationForm[`total_hours`] = "";
      if (breakDownToTime) this.kernelStationForm[`break_down_hours`] = "";

      // Call the function, breakdown times are optional
      this.calculateTimeDifference(
        startingTime,
        stoppingTime,
        breakDownFromTime,
        breakDownToTime
      );
    },

    addDetails() {
      // Validate fields before adding
      if (
        !this.kernelStationForm.break_down_hours_from ||
        !this.kernelStationForm.break_down_hours_to ||
        !this.kernelStationForm.break_down_hours ||
        !this.kernelStationForm.reason_or_rectification
      ) {
        this.$q.notify({
          type: "negative",
          message: "Please fill all breakdown details before adding",
        });
        return;
      }

      // Calculate the next index (handle case where breakDownDetailsArray might be empty)
      const nextIndex =
        this.kernelStationForm.breakDownDetailsArray.length > 0
          ? Math.max(
              ...this.kernelStationForm.breakDownDetailsArray.map(
                (item) => item.index
              )
            ) + 1
          : 1;

      // Add the new breakdown detail
      this.kernelStationForm.breakDownDetailsArray.push({
        index: nextIndex,
        break_down_hours_from: this.kernelStationForm.break_down_hours_from,
        break_down_hours_to: this.kernelStationForm.break_down_hours_to,
        break_down_hours: this.kernelStationForm.break_down_hours,

        reason_or_rectification: this.kernelStationForm.reason_or_rectification,
      });

      // Reset the form fields
      this.kernelStationForm.break_down_hours_from = "";
      this.kernelStationForm.break_down_hours_to = "";
      this.kernelStationForm.break_down_hours = "";
      this.kernelStationForm.reason_or_rectification = "";

      // Optional: Show success notification
      this.$q.notify({
        type: "positive",
        message: "Breakdown detail added successfully",
      });

      // console.log("Added breakdown:", this.kernelStationForm.breakDownDetails);
    },

    deleteBreakDownDetail(index) {
      this.$q
        .dialog({
          title: "Confirm Delete",
          message: "Are you sure you want to delete this breakdown detail?",
          cancel: true,
          persistent: true,
        })
        .onOk(() => {
          this.kernelStationForm.breakDownDetailsArray.splice(index, 1);
          this.$q.notify({
            type: "positive",
            message: "Breakdown detail deleted successfully",
          });
        });
    },

    //calculate difference of time
    calculateTimeDifference(
      startingTime = null,
      stoppingTime = null,
      breakDownFromTime = null,
      breakDownToTime = null
    ) {
      // Calculate total_hours only if both starting and stopping times are provided
      if (startingTime && stoppingTime) {
        const start = this.parseTime(startingTime);
        const stop = this.parseTime(stoppingTime);

        // Calculate the time difference in minutes
        let diffInMinutes;
        if (stop < start) {
          this.$set(
            this.errorMessages,
            `kernel_error_msg1`,
            "Stop time must be greater stop time"
          );
          return;
        } else {
          // Normal case where stop time is after start time
          this.$set(this.errorMessages, `kernel_error_msg1`, "");
          diffInMinutes =
            stop.getHours() * 60 +
            stop.getMinutes() -
            (start.getHours() * 60 + start.getMinutes());
        }

        // Convert the difference into hours and minutes
        let hours = Math.floor(diffInMinutes / 60);
        let minutes = Math.floor(diffInMinutes % 60);

        // Format hours and minutes with leading zeroes
        const formattedHours = String(hours).padStart(2, "0");
        const formattedMinutes = String(minutes).padStart(2, "0");

        // Update the total_hours field (you can set it as needed)
        const totalHours = `${formattedHours}:${formattedMinutes}`;
        this.kernelStationForm[`total_hours`] = totalHours;
      } else {
        console.log(
          "Starting or stopping time not provided, skipping total hours calculation."
        );
      }

      // Calculate breakdown hours if both breakdown times are provided
      if (breakDownFromTime && breakDownToTime) {
        const breakStart = this.parseTime(breakDownFromTime);
        const breakStop = this.parseTime(breakDownToTime);

        let breakDiffInMinutes;
        if (breakStop < breakStart) {
          // Handle time crossing midnight for breakdown hours
          this.$set(
            this.errorMessages,
            `kernel_error_msg2`,
            "break down last time must be greater start"
          );
          return;
        } else {
          this.$set(this.errorMessages, `kernel_error_msg2`, "");
          breakDiffInMinutes =
            breakStop.getHours() * 60 +
            breakStop.getMinutes() -
            (breakStart.getHours() * 60 + breakStart.getMinutes());
        }

        let breakHours = Math.floor(breakDiffInMinutes / 60);
        let breakMinutes = Math.floor(breakDiffInMinutes % 60);

        const formattedBreakHours = String(breakHours).padStart(2, "0");
        const formattedBreakMinutes = String(breakMinutes).padStart(2, "0");

        const breakDownHours = `${formattedBreakHours}:${formattedBreakMinutes}`;
        this.kernelStationForm[`break_down_hours`] = breakDownHours;
      } else {
        console.log(
          "Breakdown times not provided, skipping breakdown hours calculation."
        );
      }
    },

    parseTime(timeString) {
      const [hours, minutes] = timeString.split(":").map(Number);
      const date = new Date();
      date.setHours(hours);
      date.setMinutes(minutes);
      return date;
    },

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
      this.kernelStationForm.time = this.getCurrentTime(); // Set initial time
      setInterval(() => {
        this.kernelStationForm.time = this.getCurrentTime(); // Update time every second
      }, 1000); // Update every 1 second
    },

    async KernelStationLogOnSubmit() {
      let userDetailsData = JSON.parse(localStorage.getItem("userDetails"));

      const TotalKernelStationLogDetails = {
        ...this.kernelStationForm,
        ...userDetailsData,
      };

      const validate = await this.$refs.kernelForm.validate();
      if (validate) {

        if (this.unaddedBreakdownDetailsExist && this.kernelStationForm.breakDownDetailsArray.length===0) {
      Notify.create({
        message: "You have unsaved breakdown details! Click 'Add Details' before submitting.",
        color: "negative",
        position: "top",
        timeout: 2000,
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
      return; // Prevent submission
    }
        try {
          if (navigator.onLine === true) {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/kernelStationLogEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(TotalKernelStationLogDetails),
              }
            );

            const result = await response.json();
            if (result.IsDataUploaded == true) {
              Notify.create({
                message: "✔ Kernel Station Details Submitted",
                color: "positive",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              this.KernelStationLogOnReset();
            } else if (result.IsDataUploaded == false) {
              Notify.create({
                message: "❌ Kernel Station Details Submission Failed",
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
            this.KernelDataSaveToIndexedDB(TotalKernelStationLogDetails);
          }
        } catch (error) {
          Notify.create({
            message: "Error while uploading",
            color: "negative",
            position: "top",
            timeout: 2000,
            actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
          });
          this.KernelStationLogOnReset();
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

    KernelStationLogOnReset() {
      this.kernelStationForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        UNIT: "",
        de_stoner_fan_amps: "",
        ltds_fan1_amps: "",
        ltds_fan2_amps: "",
        shell_trn_fan: "",
        hyd_cycl_pump1_pressure: "",
        hyd_cycl_pump1_amps: "",
        hyd_cycl_pump2_pressure: "",
        hyd_cycl_pump2_amps: "",
        hyd_cycl_pump3_pressure: "",
        hyd_cycl_pump3_amps: "",
        ripple_mill1_amps: "",
        ripple_mill2_amps: "",
        ripple_mill3_amps: "",
        drier1_temp: "",
        drier2_temp: "",
        drier3_temp: "",
        nut_elev_amp: "",
        w_ker_ele_amps: "",
        ker_ele_amps: "",
        conveyor_amps: "",
        stop_timing: "",
        starting_time: "",
        reason_or_rectification: "",
        break_down_hours_from: "",
        break_down_hours_to: "",
        break_down_hours: "",
      };
      this.$nextTick(() => {
        this.$refs.kernelForm.resetValidation();
      });
    },
    KernelDataSaveToIndexedDB(data) {
      const transactionKernel = this.db.transaction(
        ["kernelStationFormData"],
        "readwrite"
      );
      const objectStore = transactionKernel.objectStore(
        "kernelStationFormData"
      );
      objectStore.add(data);

      transactionKernel.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionKernel.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      // this.KernelStationLogOnReset();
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
.kernel_error_msg {
  color: #c10015;
  position: absolute;
  bottom: 4px;
  left: 9px;
  font-size: 11px;
  display: inline-block;
  height: 20px;
  line-height: 1;
}

@media screen and (max-width: 800px) {
  .kernel_error_msg {
    font-size: 8px !important;
  }
}
</style>
