<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Boiler Station Log
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncBoilerStationData()"
          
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
      <q-form ref="boilForm" class="BlFrm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span>
              <div style="width: 55%">
                <q-input
                  dense
                  outlined
                  v-model="boilerStationForm.date"
                  :rules="[required('date')]"
                >
                  <template v-slot:append>
                    <q-icon name="event" class="cursor-pointer">
                      <q-popup-proxy
                        cover
                        transition-show="scale"
                        transition-hide="scale"
                      >
                        <q-date v-model="boilerStationForm.date">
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
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Shift : </span>
              <div style="width: 55%">
                <!-- <q-input
                  outlined
                  dense
                  v-model="boilerStationForm.shift"
                  readonly
                  label="Shift"
                  :rules="[required('shift')]"
                /> -->

                <q-select
                  outlined
                  dense
                  v-model="boilerStationForm.shift"
                  :options="options"
                  label="Shift"
                  :rules="[required('shift')]"
                />
              </div>
            </div>
          </div>
          <div class="line-tr"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Time : </span>
              <div style="width: 55%; margin-bottom: 20px">
                <q-input
                  outlined
                  dense
                  v-model="boilerStationForm.dateTime"
                  label="Time"
                  :rules="[required('Time')]"
                >
                </q-input>
              </div>
            </div>
          </div>
        </div>

        <div class="subtitle" style="margin-top: 0px">
          <p class="text-center q-mt-sm">Boiler Station Readings</p>
        </div>

        <div class="flex flex-center">
          <div class="left">
            <div class="input-feilds q-mt-md">
              <span class="input-text1 text-wd-hev1"
                >Main Steam Pressures(Kg/cm2) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.main_steam_pressure"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].main_steam_pressure
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0].main_steam_pressure
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].main_steam_pressure
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1].main_steam_pressure
                  }}
                </div>
              </div>
            </div>
            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >Main Steam Temp(Deg) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.main_steam_temperature"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].main_steam_temperature
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .main_steam_temperature
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].main_steam_temperature
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .main_steam_temperature
                  }}
                </div>
              </div>
            </div>

            <div class="input-feilds q-mt-md">
              <span class="input-text1 text-wd-hev1"
                >Boiler Load (MT/HR) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.boiler_load"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].boiler_load
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfBoilerStation[0].boiler_load }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].boiler_load
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfBoilerStation[1].boiler_load }}
                </div>
              </div>
            </div>
            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >Drum Water Level (%) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.drum_water_lever_percentage"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0]
                      .drum_water_lever_percentage
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .drum_water_lever_percentage
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1]
                      .drum_water_lever_percentage
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .drum_water_lever_percentage
                  }}
                </div>
              </div>
            </div>

            <div class="input-feilds q-mt-md">
              <span class="input-text1 text-wd-hev1"
                >Deaerator Outlet Temp Deg.C :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.deaerator_outlet_temp"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].deaerator_outlet_temp
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .deaerator_outlet_temp
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].deaerator_outlet_temp
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .deaerator_outlet_temp
                  }}
                </div>
              </div>
            </div>
            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >Economiser Outlet Water Temp (Deg) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.economiser_outlet_water_temp"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0]
                      .economiser_outlet_water_temp
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .economiser_outlet_water_temp
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1]
                      .economiser_outlet_water_temp
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .economiser_outlet_water_temp
                  }}
                </div>
              </div>
            </div>

            <div class="input-feilds q-mt-md">
              <span class="input-text1 text-wd-hev1"
                >Flue Gas Temp (Deg) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.flue_gas_temp"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].flue_gas_temp
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfBoilerStation[0].flue_gas_temp }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].flue_gas_temp
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfBoilerStation[1].flue_gas_temp }}
                </div>
              </div>
            </div>
            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >Economiser Outlet Flue Gas Temp (Deg) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.economiser_outlet_flue_gas_temp"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0]
                      .economiser_outlet_flue_gas_temp
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .economiser_outlet_flue_gas_temp
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1]
                      .economiser_outlet_flue_gas_temp
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .economiser_outlet_flue_gas_temp
                  }}
                </div>
              </div>
            </div>

            <div class="input-feilds q-mt-md">
              <span class="input-text1 text-wd-hev1"
                >FW Pump Dis.Pressures(Kg/cm2) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.fw_pump_dis_pressures"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].fw_pump_dis_pressures
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .fw_pump_dis_pressures
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].fw_pump_dis_pressures
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .fw_pump_dis_pressures
                  }}
                </div>
              </div>
            </div>
            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >FD Fan Outlet Draught (MM/WG) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.fd_fan_outlet_draught"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].fd_fan_outlet_draught
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .fd_fan_outlet_draught
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].fd_fan_outlet_draught
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .fd_fan_outlet_draught
                  }}
                </div>
              </div>
            </div>

            <div class="input-feilds q-mt-md">
              <span class="input-text1 text-wd-hev1"
                >SA Fan Outlet Draught (MM/WG) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.sa_fan_outlet_draught"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].sa_fan_outlet_draught
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .sa_fan_outlet_draught
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].sa_fan_outlet_draught
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .sa_fan_outlet_draught
                  }}
                </div>
              </div>
            </div>
            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >Furnace Pressure (MM/WG) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.furnace_pressure"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].furnace_pressure
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0].furnace_pressure
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].furnace_pressure
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1].furnace_pressure
                  }}
                </div>
              </div>
            </div>

            <div class="input-feilds q-mt-md">
              <span class="input-text1 text-wd-hev1"
                >MDC Inlet Draught (MM/WG) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.mdc_inlet_draught"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].mdc_inlet_draught
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0].mdc_inlet_draught
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].mdc_inlet_draught
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1].mdc_inlet_draught
                  }}
                </div>
              </div>
            </div>
            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >ID Fan Inlet Draught (MM/WG) :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.id_fan_inlet_draught"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].id_fan_inlet_draught
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0]
                      .id_fan_inlet_draught
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].id_fan_inlet_draught
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1]
                      .id_fan_inlet_draught
                  }}
                </div>
              </div>
            </div>

            <div class="q-mt-md input-feilds">
              <span class="input-text1 text-wd-hev1"
                >DM Water Stock Ltrs :
              </span>
              <div style="width: 30%">
                <q-input
                  dense
                  v-model="boilerStationForm.dm_water_stock_ltrs"
                  :rules="[requiredRange('Fuel Feeder 1RPM')]"
                  type="number"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 0 &&
                    todayShiftDetailsOfBoilerStation[0].dm_water_stock_ltrs
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[0].dm_water_stock_ltrs
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfBoilerStation.length > 1 &&
                    todayShiftDetailsOfBoilerStation[1].dm_water_stock_ltrs
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfBoilerStation[1].dm_water_stock_ltrs
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-center q-mt-md">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">Feed Water Flow Readings</th>
                </tr>
                <tr>
                  <th>Opening</th>
                  <th>Closing</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 200px">
                      <q-input
                        dense
                        v-model="
                          boilerStationForm.feed_water_flow_readings_opening
                        "
                        :rules="[requiredRange('id fan rpm')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 0 &&
                          todayShiftDetailsOfBoilerStation[0]
                            .feed_water_flow_readings_opening
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[0]
                            .feed_water_flow_readings_opening
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 1 &&
                          todayShiftDetailsOfBoilerStation[1]
                            .feed_water_flow_readings_opening
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[1]
                            .feed_water_flow_readings_opening
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 200px">
                      <q-input
                        dense
                        v-model="
                          boilerStationForm.feed_water_flow_readings_closing
                        "
                        :rules="[requiredRange('ID Fan Amps')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 0 &&
                          todayShiftDetailsOfBoilerStation[0]
                            .feed_water_flow_readings_closing
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[0]
                            .feed_water_flow_readings_closing
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 1 &&
                          todayShiftDetailsOfBoilerStation[1]
                            .feed_water_flow_readings_closing
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[1]
                            .feed_water_flow_readings_closing
                        }}
                      </div>
                    </div>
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
              v-model="boilerStationForm.remarks"
              type="textarea"
              float-label="Textarea"
              :max-height="10"
              :min-rows="2"
            />
            <div
              v-if="
                todayShiftDetailsOfBoilerStation.length > 0 &&
                todayShiftDetailsOfBoilerStation[0].remarks
              "
              class="text-orange"
            >
              {{ this.todayShiftDetailsOfBoilerStation[0].remarks }}
            </div>
            <div
              v-if="
                todayShiftDetailsOfBoilerStation.length > 1 &&
                todayShiftDetailsOfBoilerStation[1].remarks
              "
              class="text-blue"
            >
              {{ this.todayShiftDetailsOfBoilerStation[1].remarks }}
            </div>
          </div>
        </div>

        <div class="subtitle q-mt-md" style="margin-top: 20px">
          <p class="text-center q-mt-sm">BREAK DOWN DETAILS</p>
        </div>

        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="3">Break down hours</th>
                  <th rowspan="2">Reason / Rectification of Break Down</th>
                </tr>
                <tr>
                  <th>From</th>
                  <th>To</th>
                  <th>Hrs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Time in"
                        dense
                        outlined
                        v-model="boilerStationForm.break_down_hours_from"
                        mask="time"
                        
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
                                v-model="
                                  boilerStationForm.break_down_hours_from
                                "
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
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 0 &&
                          todayShiftDetailsOfBoilerStation[0]
                            .break_down_hours_from
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[0]
                            .break_down_hours_from
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 1 &&
                          todayShiftDetailsOfBoilerStation[1]
                            .break_down_hours_from
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[1]
                            .break_down_hours_from
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="To Time"
                        dense
                        outlined
                        v-model="boilerStationForm.break_down_hours_to"
                        mask="time"
                        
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
                                v-model="boilerStationForm.break_down_hours_to"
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
                        class="error_msg"
                        v-if="errorMessages[`error_msg`]"
                        >{{ errorMessages[`error_msg`] }}</span
                      >

                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 0 &&
                          todayShiftDetailsOfBoilerStation[0]
                            .break_down_hours_to
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[0]
                            .break_down_hours_to
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 1 &&
                          todayShiftDetailsOfBoilerStation[1]
                            .break_down_hours_to
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[1]
                            .break_down_hours_to
                        }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="boilerStationForm.break_down_total_hours"
                       
                        type="text"
                        readonly
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 0 &&
                          todayShiftDetailsOfBoilerStation[0]
                            .break_down_total_hours
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[0]
                            .break_down_total_hours
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfBoilerStation.length > 1 &&
                          todayShiftDetailsOfBoilerStation[1]
                            .break_down_total_hours
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfBoilerStation[1]
                            .break_down_total_hours
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <textarea
                      v-model="boilerStationForm.reason_or_rectification"
                      style="width: 100%"
                    >
                    </textarea>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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
        <div v-if="this.boilerStationForm.breakDownDetailsArray.length">
          <q-table
            :title="title1"
            style="font-family: verdana"
            :data="boilerStationForm.breakDownDetailsArray"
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
            @click="BoilerLogOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="BoilerLogOnReset"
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
                        Manual Boiler Station Log Sheet 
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
                        src="/milloperations/millOperationDocuments/boilerStationLog.pdf"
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
  name: "BoilerStationLog",
  data() {
    return {
      ...validations,
   
       pagination: {
        rowsPerPage: 0,
        page: 1,
      },
      date:"",
      options: ["Shift A", "Shift B", "Shift C"],
      time: new Date().toLocaleTimeString(),
       title1: "Break Down Details",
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
          label: "Hrs",
          field: "break_down_total_hours",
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
      editDialogBox: false,

      boilerStationForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        breakDownDetailsArray: [],
        shift: "",
        dateTime: "",
        main_steam_pressure: "",
        main_steam_temperature: "",
        boiler_load: "",
        drum_water_lever_percentage: "",
        deaerator_outlet_temp: "",
        economiser_outlet_water_temp: "",
        flue_gas_temp: "",
        fw_pump_dis_pressures: "",
        fd_fan_outlet_draught: "",
        furnace_pressure: "",
        mdc_inlet_draught: "",
        id_fan_inlet_draught: "",
        dm_water_stock_ltrs: "",
        feed_water_flow_readings_opening: "",
        feed_water_flow_readings_closing: "",
        remarks: "",
        break_down_hours_from: "",
        break_down_hours_to: "",
        break_down_total_hours: "",
        reason_or_rectification: "",
      },

      errorMessages: {
        error_msg: "",
      },

      maximizedToggle: true,
      visible:false,
small:false,
showMillDoc: false,
      UserInfo: {},
      todayShiftDetailsOfBoilerStation: [],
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
    this.gettodayShiftDetailsOfBoilerStation();
  },
computed: {
    shift() {
      return this.options[this.todayShiftDetailsOfBoilerStation.length];
    },
    unaddedBreakdownDetailsExist() {
    return (
      this.boilerStationForm.breakDownTime !== '' ||
      this.boilerStationForm.breakDownDescription !== '' ||
      this.boilerStationForm.breakDownActionTaken !== ''
    );
  }
  },
  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncBoilerStationFormData"]),
    
     
 addDetails() {
  // Validate fields before adding
  if (!this.boilerStationForm.break_down_hours_from || 
      !this.boilerStationForm.break_down_hours_to || 
      !this.boilerStationForm.break_down_total_hours ||
      !this.boilerStationForm.reason_or_rectification) {
    this.$q.notify({
      type: 'negative',
      message: 'Please fill all breakdown details before adding'
    });
    return;
  }

  // Calculate the next index (handle case where breakDownDetailsArray might be empty)
  const nextIndex = this.boilerStationForm.breakDownDetailsArray.length > 0 
    ? Math.max(...this.boilerStationForm.breakDownDetailsArray.map(item => item.index)) + 1
    : 1;

  // Add the new breakdown detail
  this.boilerStationForm.breakDownDetailsArray.push({
    index: nextIndex,
    break_down_hours_from: this.boilerStationForm.break_down_hours_from,
    break_down_hours_to: this.boilerStationForm.break_down_hours_to,
    break_down_total_hours: this.boilerStationForm.break_down_total_hours,
    
    reason_or_rectification: this.boilerStationForm.reason_or_rectification,
  });

  // Reset the form fields
  this.boilerStationForm.break_down_hours_from = '';
  this.boilerStationForm.break_down_hours_to = '';
   this.boilerStationForm.break_down_total_hours = '';
  this.boilerStationForm.reason_or_rectification = '';

  // Optional: Show success notification
  this.$q.notify({
    type: 'positive',
    message: 'Breakdown detail added successfully'
  });

  // console.log("Added breakdown:", this.boilerStationForm.breakDownDetails);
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
          this.boilerStationForm.breakDownDetailsArray.splice(index, 1);
          this.$q.notify({
            type: "positive",
            message: "Breakdown detail deleted successfully",
          });
        });
    },

    onTimeChange() {
      // Call the time difference function whenever any of the inputs changes
      const startingTime = this.boilerStationForm.break_down_hours_from;
      const stoppingTime = this.boilerStationForm.break_down_hours_to;

      // Call the function, breakdown times are optional
      this.calculateTimeDifference(startingTime, stoppingTime);
    },
    

    //calculate difference of time
    calculateTimeDifference(startingTime = null, stoppingTime = null) {
      // Calculate total_hours only if both starting and stopping times are provided
      if (startingTime && stoppingTime) {
        const start = this.parseTime(startingTime);
        const stop = this.parseTime(stoppingTime);

        // Calculate the time difference in minutes
        let diffInMinutes;
        if (stop < start) {
          this.$set(
            this.errorMessages,
            `error_msg`,
            "End time must be greater"
          );
          return;
        } else {
          // Normal case where stop time is after start time
          this.$set(this.errorMessages, `error_msg`, "");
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
        this.boilerStationForm[`break_down_total_hours`] = totalHours;
      } else {
        console.log(
          "Starting or stopping time not provided, skipping total hours calculation."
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

    async syncBoilerStationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncBoilerStationFormData();
    },

    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`;
    },
    // Method to start the clock and update time every second
    startClock() {
      this.boilerStationForm.dateTime = this.getCurrentTime();
      setInterval(() => {
        this.boilerStationForm.dateTime = this.getCurrentTime();
      }, 1000);
    },

    async gettodayShiftDetailsOfBoilerStation() {
      let user = JSON.parse(localStorage.getItem("userDetails"));
    },

    async BoilerLogOnSubmit() {
      let userDetailsData = JSON.parse(localStorage.getItem("userDetails"));

      const TotalBoilerStationLogDetails = {
        ...this.boilerStationForm,
        ...userDetailsData,
      };
      console.log("TotalBoilerStationLogDetails", TotalBoilerStationLogDetails);

      const validate = await this.$refs.boilForm.validate();

      if (validate) {

        if (this.unaddedBreakdownDetailsExist && this.boilerStationForm.breakDownDetailsArray.length===0) {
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
                "http://localhost/pflipalmpg/web-services/MillOperations/boilerStationLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(TotalBoilerStationLogDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ Boiler Station Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                //  this.BoilerLogOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ Boiler Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                //  this.BoilerLogOnReset();
              }
            } else {
              this.BoilerStationDataSaveToIndexedDB(TotalBoilerStationLogDetails);

            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            //  this.BoilerLogOnReset();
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
    BoilerLogOnReset() {
      this.boilerStationForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        shift: "",
        breakDownDetailsArray :[],
        dateTime: "",
        main_steam_pressure: "",
        main_steam_temperature: "",
        boiler_load: "",
        drum_water_lever_percentage: "",
        deaerator_outlet_temp: "",
        economiser_outlet_water_temp: "",
        flue_gas_temp: "",
        fw_pump_dis_pressures: "",
        fd_fan_outlet_draught: "",
        furnace_pressure: "",
        mdc_inlet_draught: "",
        id_fan_inlet_draught: "",
        dm_water_stock_ltrs: "",
        feed_water_flow_readings_opening: "",
        feed_water_flow_readings_closing: "",
        remarks: "",
        break_down_hours_from: "",
        break_down_hours_to: "",
        break_down_total_hours: "",
        reason_or_rectification: "",
      };

      this.$nextTick(()=>{
        this.$refs.boilForm.resetValidation();
      })
    },
    BoilerStationDataSaveToIndexedDB(data) {
      const transactionBoilerStation = this.db.transaction(
        ["boilerStationFormData"],
        "readwrite"
      );
      const objectStore = transactionBoilerStation.objectStore("boilerStationFormData");
      objectStore.add(data);

      transactionBoilerStation.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionBoilerStation.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.BoilerLogOnReset();
    },


    // sync process methods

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
.error_msg {
  color: #c10015;
  position: absolute;
  bottom: 5px;
  left: 9px;
  font-size: 11px;
  display: inline-block;
  height: 20px;
  line-height: 1;
}

@media screen and (max-width: 800px) {
  .error_msg {
    font-size: 8px !important;
  }
}
@media (max-width: 602px) {
}
</style>
