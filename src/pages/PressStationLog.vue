<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Press Station Log
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncPressStationData()"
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
      <q-form ref="pressForm" class="BlFrm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="pressStationForm.date"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="pressStationForm.date">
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
              <div style="width: 55%">
                <q-select
                  outlined
                  dense
                  v-model="pressStationForm.shift"
                  :options="options"
                  label="Shift"
                  :rules="[required('shift')]"
                />
                <div
                  v-if="
                    todayCompletedShiftDetailsOfPressStaionLog.length > 0 &&
                    todayCompletedShiftDetailsOfPressStaionLog[0].shift
                  "
                  class="text-orange"
                >
                  {{ this.todayCompletedShiftDetailsOfPressStaionLog[0].shift }}
                </div>
                <div
                  v-if="
                    todayCompletedShiftDetailsOfPressStaionLog.length > 1 &&
                    todayCompletedShiftDetailsOfPressStaionLog[1].shift
                  "
                  class="text-blue"
                >
                  {{ this.todayCompletedShiftDetailsOfPressStaionLog[1].shift }}
                </div>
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
                  v-model="pressStationForm.dateTime"
                  label="Time"
                  :rules="[required('Time')]"
                >
                </q-input>
                <div
                  v-if="
                    todayCompletedShiftDetailsOfPressStaionLog.length > 0 &&
                    todayCompletedShiftDetailsOfPressStaionLog[0].dateTime
                  "
                  class="text-orange"
                >
                  {{
                    this.todayCompletedShiftDetailsOfPressStaionLog[0].dateTime
                  }}
                </div>
                <div
                  v-if="
                    todayCompletedShiftDetailsOfPressStaionLog.length > 1 &&
                    todayCompletedShiftDetailsOfPressStaionLog[1].dateTime
                  "
                  class="text-blue"
                >
                  {{
                    this.todayCompletedShiftDetailsOfPressStaionLog[1].dateTime
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">SFB Conveyor</th>
                </tr>
                <tr>
                  <th>SFB Conveyor-1 <br />Amps</th>
                  <th>SFB Conveyor-2 <br />Amps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.sfb_conveyor1"
                        :rules="[requiredRange('SFB Conveyor1')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .sfb_conveyor1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .sfb_conveyor1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .sfb_conveyor1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .sfb_conveyor1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.sfb_conveyor2"
                        :rules="[requiredRange('SFB Conveyor2')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .sfb_conveyor2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .sfb_conveyor2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .sfb_conveyor2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .sfb_conveyor2
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="input-feilds q-ml-md q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="3">STRIP</th>
                </tr>
                <tr>
                  <th>Strip No-1</th>
                  <th>Strip No-2</th>
                  <th>Strip No-3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.strip_no1"
                        :rules="[requiredRange('Strip No1')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .strip_no1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .strip_no1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .strip_no1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .strip_no1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.strip_no2"
                        :rules="[requiredRange('Strip No2')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .strip_no2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .strip_no2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .strip_no2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .strip_no2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.strip_no3"
                        :rules="[requiredRange('Strip No3')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .strip_no3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .strip_no3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .strip_no3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .strip_no3
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">FRUIT ELEVATOR</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Fruit Elevator-1</th>
                  <!-- {{ userDetails.plant_name }} -->
                  <th v-if="userDetails.plant_name === 'Peddapuram'">
                    Fruit Elevator-2
                  </th>
                  <th v-if="userDetails.plant_name === 'Peddapuram'">
                    Fruit Elevator-3
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.fruit_elevator1"
                        :rules="[requiredRange('Fruit Elevator1')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .fruit_elevator1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .fruit_elevator1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .fruit_elevator1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .fruit_elevator1
                        }}
                      </div>
                    </div>
                  </td>
                  <td v-if="userDetails.plant_name === 'Peddapuram'">
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.fruit_elevator2"
                        :rules="[requiredRange('Fruit Elevator2')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .fruit_elevator2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .fruit_elevator2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .fruit_elevator2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .fruit_elevator2
                        }}
                      </div>
                    </div>
                  </td>
                  <td v-if="userDetails.plant_name === 'Peddapuram'">
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.fruit_elevator3"
                        :rules="[requiredRange('Fruit Elevator3')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .fruit_elevator3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .fruit_elevator3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .fruit_elevator3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .fruit_elevator3
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">DIGESTOR PRESSURE READINGS</p>
        </div>
        <div class="">
          <div class="" style="width: 100%">
            <table class="q-mt-md q-mb-md">
              <thead>
                <tr>
                  <th colspan="2">Digestor 1</th>
                  <th colspan="2">Pressure No-1</th>
                  <th colspan="2">Digestor 2</th>
                  <th colspan="2">Pressure No-2</th>
                </tr>
                <tr>
                  <th>Temp</th>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Hydraulic Pressure</th>
                  <th>Temp</th>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Hydraulic Pressure</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_temp1"
                        :rules="[requiredRange('Digestor Temp1')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_amps1"
                        :rules="[requiredRange('Digestor Amps1')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_temp1"
                        :rules="[requiredRange('Press No Amps1')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_hydraulic_pressure1"
                        :rules="[
                          requiredRange('Press No Hyderaulic Pressure1'),
                        ]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_temp2"
                        :rules="[requiredRange('Digestor Temp2')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_amps2"
                        :rules="[requiredRange('Digestor Amps2')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_temp2"
                        :rules="[requiredRange('Press No Amps2')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_hydraulic_pressure2"
                        :rules="[
                          requiredRange('Press No Hyderaulic Pressure2'),
                        ]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure2
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="" style="width: 100%">
            <table class="q-mt-md q-mb-md">
              <thead>
                <tr>
                  <th colspan="2">Digestor-3</th>
                  <th colspan="2">Pressure No-3</th>
                  <th colspan="2">Digestor-4</th>
                  <th colspan="2">Pressure No-4</th>
                </tr>
                <tr>
                  <th>Temp</th>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Hydraulic Pressure</th>
                  <th>Temp</th>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Hydraulic Pressure</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_temp3"
                        :rules="[requiredRange('Digestor Temp3')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp3
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_amps3"
                        :rules="[requiredRange('Digestor Amps3')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps3
                        }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_temp3"
                        :rules="[requiredRange('Press No Amps3')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp3
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_hydraulic_pressure3"
                        :rules="[
                          requiredRange('Press No Hyderaulic Pressure3'),
                        ]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure3
                        }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_temp4"
                        :rules="[requiredRange('Digestor Temp4')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp4
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp4
                        }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_amps4"
                        :rules="[requiredRange('Digestor Amps4')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps4
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps4
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_temp4"
                        :rules="[requiredRange('Press No Amps4')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp4
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp4
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_hydraulic_pressure4"
                        :rules="[
                          requiredRange('Press No Hyderaulic Pressure4'),
                        ]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure4
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure4
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="" style="width: 100%">
            <table class="q-mt-md q-mb-md">
              <thead>
                <tr>
                  <th colspan="2">Digestor-5</th>
                  <th colspan="2">Pressure No-5</th>
                  <th colspan="2">Digestor-6</th>
                  <th colspan="2">Pressure No-6</th>
                </tr>
                <tr>
                  <th>Temp</th>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Hydraulic Pressure</th>
                  <th>Temp</th>
                  <th>Amps</th>
                  <th>Amps</th>
                  <th>Hydraulic Pressure</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_temp5"
                        :rules="[requiredRange('Digestor Temp5')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp5
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp5
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp5
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp5
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_amps5"
                        :rules="[requiredRange('Digestor Amps5')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps5
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps5
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps5
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps5
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_temp5"
                        :rules="[requiredRange('Press No Amps4')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp5
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp5
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp5
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp5
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_hydraulic_pressure5"
                        :rules="[
                          requiredRange('Press No Hyderaulic Pressure5'),
                        ]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure5
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure5
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure5
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure5
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_temp6"
                        :rules="[requiredRange('Digestor Temp6')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp6
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_temp6
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp6
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_temp6
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.digestor_amps6"
                        :rules="[requiredRange('Digestor Amps6')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps6
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .digestor_amps6
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps6
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .digestor_amps6
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_temp6"
                        :rules="[requiredRange('Press No Amps6')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp6
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_temp6
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp6
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_temp6
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.press_no_hydraulic_pressure6"
                        :rules="[
                          requiredRange('Press No Hyderaulic Pressure6'),
                        ]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure6
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .press_no_hydraulic_pressure6
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure6
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .press_no_hydraulic_pressure6
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- cake brayers -->
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md q-mb-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">Cake Break Conveyors</th>
                </tr>
                <tr>
                  <th>No 1 Amps</th>
                  <th>No 2 Amps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="pressStationForm.cake_breake_conveyor_no1_amps"
                        :rules="[requiredRange('Cake Break Conveyor No1 Amps')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .cake_breake_conveyor_no1_amps
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .cake_breake_conveyor_no1_amps
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .cake_breake_conveyor_no1_amps
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .cake_breake_conveyor_no1_amps
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        style="width: 100px"
                        dense
                        v-model="pressStationForm.cake_breake_conveyor_no2_amps"
                        :rules="[requiredRange('Cake Break Conveyor No2 Amps')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .cake_breake_conveyor_no2_amps
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .cake_breake_conveyor_no2_amps
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .cake_breake_conveyor_no2_amps
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .cake_breake_conveyor_no2_amps
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- total -->
        <div class="flex flex-center">
          <div class="input-feilds q-mt-sm">
            <span class="input-text text-wd-hev"
              >Total FFB Cages/Qty Processed:
            </span>
            <div style="width: 20%">
              <q-input
                dense
                v-model="pressStationForm.total_ffb_cages_or_qty_processed"
                :rules="[requiredRange('Fur (mmw)')]"
                type="number"
                outlined
                label="Input"
                :min="0"
                class="q-mt-md"
              />
              <div
                v-if="
                  todayCompletedShiftDetailsOfPressStaionLog.length > 0 &&
                  todayCompletedShiftDetailsOfPressStaionLog[0]
                    .total_ffb_cages_or_qty_processed
                "
                class="text-orange"
              >
                {{
                  this.todayCompletedShiftDetailsOfPressStaionLog[0]
                    .total_ffb_cages_or_qty_processed
                }}
              </div>
              <div
                v-if="
                  todayCompletedShiftDetailsOfPressStaionLog.length > 1 &&
                  todayCompletedShiftDetailsOfPressStaionLog[1]
                    .total_ffb_cages_or_qty_processed
                "
                class="text-blue"
              >
                {{
                  this.todayCompletedShiftDetailsOfPressStaionLog[1]
                    .total_ffb_cages_or_qty_processed
                }}
              </div>
            </div>
          </div>
        </div>

        <!-- total press running hours -->
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Total Press Running Hours</p>
        </div>
        <div class="q-mt-md q-mb-md">
          <div class="input-fields">
            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th></th>
                  <th>Start Time</th>
                  <th>Stop Time</th>
                  <th>Total Hours</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Press No-1</td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Start Time"
                        dense
                        outlined
                        v-model="pressStationForm.start_time1"
                        mask="time"
                        :rules="[required('field')]"
                        @click="showTimePicker(11)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup11"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.start_time1"
                                @input="onTimeChange($event, 1)"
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
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time1
                        }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.stop_time1"
                        mask="time"
                        :rules="[required('field')]"
                        @click="showTimePicker2(11)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup12"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.stop_time1"
                                @input="onTimeChange($event, 1)"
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
                        v-if="errorMessages[`error_msg1`]"
                        >{{ errorMessages[`error_msg1`] }}</span
                      >
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.total_hours1"
                        :rules="[requiredRange('Total Hours1')]"
                        type="text"
                        outlined
                        label="Total"
                        readonly
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours1
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours1
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Press No-2</td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Start Time"
                        dense
                        outlined
                        v-model="pressStationForm.start_time2"
                        :rules="[requiredRange('Start Time2')]"
                        mask="time"
                        @click="showTimePicker(21)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup21"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.start_time2"
                                @input="onTimeChange($event, 2)"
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
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.stop_time2"
                        :rules="[requiredRange('Stop Time2')]"
                        mask="time"
                        @click="showTimePicker2(21)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup22"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.stop_time2"
                                @input="onTimeChange($event, 2)"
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
                        v-if="errorMessages[`error_msg2`]"
                        >{{ errorMessages[`error_msg2`] }}</span
                      >

                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.total_hours2"
                        :rules="[requiredRange('Total Hours2')]"
                        type="text"
                        outlined
                        readonly
                        label="Total"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours2
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours2
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Press No-3</td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Start Time"
                        dense
                        outlined
                        v-model="pressStationForm.start_time3"
                        :rules="[requiredRange('Start Time3')]"
                        mask="time"
                        @click="showTimePicker(31)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup31"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.start_time3"
                                @input="onTimeChange($event, 3)"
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
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time3
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.stop_time3"
                        :rules="[requiredRange('Stop Time3')]"
                        mask="time"
                        @click="showTimePicker2(31)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup32"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.stop_time3"
                                @input="onTimeChange($event, 3)"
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
                        v-if="errorMessages[`error_msg3`]"
                        >{{ errorMessages[`error_msg3`] }}</span
                      >

                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time3
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.total_hours3"
                        :rules="[requiredRange('Total Hours3')]"
                        type="text"
                        outlined
                        readonly
                        label="Total"
                        :min="0"
                        read-only
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours3
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours3
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Press No-4</td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Start Time"
                        dense
                        outlined
                        v-model="pressStationForm.start_time4"
                        :rules="[requiredRange('Start Time4')]"
                        mask="time"
                        @click="showTimePicker(41)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup41"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.start_time4"
                                @input="onTimeChange($event, 4)"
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
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time4
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time4
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.stop_time4"
                        :rules="[requiredRange('Stop Time4')]"
                        mask="time"
                        @click="showTimePicker2(41)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup42"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.stop_time4"
                                @input="onTimeChange($event, 4)"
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
                        v-if="errorMessages[`error_msg4`]"
                        >{{ errorMessages[`error_msg4`] }}</span
                      >

                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time4
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time4
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.total_hours4"
                        :rules="[requiredRange('Total Hours4')]"
                        type="text"
                        outlined
                        readonly
                        label="Total"
                        :min="0"
                        read-only
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours4
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours4
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Press No-5</td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Start Time"
                        dense
                        outlined
                        v-model="pressStationForm.start_time5"
                        :rules="[requiredRange('Start Time5')]"
                        mask="time"
                        @click="showTimePicker(51)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup51"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.start_time5"
                                @input="onTimeChange($event, 5)"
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
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time5
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time5
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time5
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time5
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.stop_time5"
                        :rules="[requiredRange('Stop Time5')]"
                        mask="time"
                        @click="showTimePicker2(51)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup52"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.stop_time5"
                                @input="onTimeChange($event, 5)"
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
                        v-if="errorMessages[`error_msg5`]"
                        >{{ errorMessages[`error_msg5`] }}</span
                      >

                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time5
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time5
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time5
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time5
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.total_hours5"
                        :rules="[requiredRange('Total Hours5')]"
                        type="text"
                        outlined
                        readonly
                        label="Total"
                        :min="0"
                        read-only
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours5
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours5
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours5
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours5
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>Press No-6</td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Start Time"
                        dense
                        outlined
                        v-model="pressStationForm.start_time6"
                        :rules="[requiredRange('Start Time6')]"
                        mask="time"
                        @click="showTimePicker(61)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup61"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.start_time6"
                                @input="onTimeChange($event, 6)"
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
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time6
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .start_time6
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time6
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .start_time6
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.stop_time6"
                        :rules="[requiredRange('Stop Time6')]"
                        mask="time"
                        @click="showTimePicker2(61)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup62"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.stop_time6"
                                @input="onTimeChange($event, 6)"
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
                        v-if="errorMessages[`error_msg6`]"
                        >{{ errorMessages[`error_msg6`] }}</span
                      >

                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time6
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .stop_time6
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time6
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .stop_time6
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="pressStationForm.total_hours6"
                        :rules="[requiredRange('Total Hours6')]"
                        type="text"
                        outlined
                        readonly
                        label="Total"
                        :min="0"
                        read-only
                      />
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours6
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .total_hours6
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours6
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .total_hours6
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="subtitle" style="margin-top: 0px">
          <p class="text-center q-mt-sm">BREAK DOWN DETAILS</p>
        </div>

        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="2">Break down hours</th>
                  <th rowspan="2">Reason / Rectification</th>
                </tr>
                <tr>
                  <th>From</th>
                  <th>To</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.break_down_hours_from"
                        mask="time"
                        @click="showTimePicker(65)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup65"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.break_down_hours_from"
                                @input="onTimeAlert($event, 7)"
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
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .break_down_hours_from
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .break_down_hours_from
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .break_down_hours_from
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .break_down_hours_from
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        class="TwoTimeInpts"
                        label="Stop Time"
                        dense
                        outlined
                        v-model="pressStationForm.break_down_hours_to"
                        mask="time"
                        @click="showTimePicker2(66)"
                      >
                        <template v-slot:append>
                          <q-icon name="access_time" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              ref="timePopup67"
                              transition-show="scale"
                              transition-hide="scale"
                            >
                              <q-time
                                v-model="pressStationForm.break_down_hours_to"
                                @input="onTimeAlert($event, 7)"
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
                        v-if="errorMessages[`error_msg7`]"
                        >{{ errorMessages[`error_msg7`] }}</span
                      >
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            0 &&
                          todayCompletedShiftDetailsOfPressStaionLog[0]
                            .break_down_hours_to
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[0]
                            .break_down_hours_to
                        }}
                      </div>
                      <div
                        v-if="
                          todayCompletedShiftDetailsOfPressStaionLog.length >
                            1 &&
                          todayCompletedShiftDetailsOfPressStaionLog[1]
                            .break_down_hours_to
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayCompletedShiftDetailsOfPressStaionLog[1]
                            .break_down_hours_to
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <textarea
                      v-model="pressStationForm.reason_or_rectification"
                    >
                    </textarea>
                    <div
                      v-if="
                        todayCompletedShiftDetailsOfPressStaionLog.length > 0 &&
                        todayCompletedShiftDetailsOfPressStaionLog[0]
                          .reason_or_rectification
                      "
                      class="text-orange"
                    >
                      {{
                        this.todayCompletedShiftDetailsOfPressStaionLog[0]
                          .reason_or_rectification
                      }}
                    </div>
                    <div
                      v-if="
                        todayCompletedShiftDetailsOfPressStaionLog.length > 1 &&
                        todayCompletedShiftDetailsOfPressStaionLog[1]
                          .reason_or_rectification
                      "
                      class="text-blue"
                    >
                      {{
                        this.todayCompletedShiftDetailsOfPressStaionLog[1]
                          .reason_or_rectification
                      }}
                    </div>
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

        <div v-if="pressStationForm.breakDownDetailsArray.length">
          <q-table
            :title="title1"
            style="font-family: verdana"
            :data="pressStationForm.breakDownDetailsArray"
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

        <div class="input-feilds q-mt-md">
          <span class="input-text" style="width: 100px">Remarks : </span>
          <div style="width: 70%; margin-left: 28px">
            <q-input
              outlined
              dense
              v-model="pressStationForm.remarks"
              type="textarea"
              float-label="Textarea"
              :max-height="10"
              :min-rows="2"
            />
            <div
              v-if="
                todayCompletedShiftDetailsOfPressStaionLog.length > 0 &&
                todayCompletedShiftDetailsOfPressStaionLog[0].remarks
              "
              class="text-orange"
            >
              {{ this.todayCompletedShiftDetailsOfPressStaionLog[0].remarks }}
            </div>
            <div
              v-if="
                todayCompletedShiftDetailsOfPressStaionLog.length > 1 &&
                todayCompletedShiftDetailsOfPressStaionLog[1].remarks
              "
              class="text-blue"
            >
              {{ this.todayCompletedShiftDetailsOfPressStaionLog[1].remarks }}
            </div>
          </div>
        </div>
        <div class="btns">
          <q-btn
            @click="PressStationLogOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="PressStationLogOnReset"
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

            <div class="text-h6">Manual Press Station Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/pressStationReport.pdf"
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
  name: "PressStationLog",
  data() {
    return {
      ...validations,
      pagination: {
        rowsPerPage: 0,
        page: 1,
      },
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
      shift: "",
      date: "",
      options: ["Shift A", "Shift B", "Shift C"],
      time: new Date().toLocaleTimeString(),
      userDetails: JSON.parse(localStorage.getItem("userDetails")),
      pressStationForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        breakDownDetailsArray: [],
        shift: "",
        dateTime: "",
        sfb_conveyor1: "",
        sfb_conveyor2: "",
        strip_no1: "",
        strip_no2: "",
        strip_no3: "",
        fruit_elevator1: "",
        fruit_elevator2: "",
        fruit_elevator3: "",
        digestor_temp1: "",
        digestor_amps1: "",
        press_no_temp1: "",
        press_no_hydraulic_pressure1: "",
        digestor_temp2: "",
        digestor_amps2: "",
        press_no_temp2: "",
        press_no_hydraulic_pressure2: "",
        digestor_temp3: "",
        digestor_amps3: "",
        press_no_temp3: "",
        press_no_hydraulic_pressure3: "",
        digestor_temp4: "",
        digestor_amps4: "",
        press_no_temp4: "",
        press_no_hydraulic_pressure4: "",
        digestor_temp5: "",
        digestor_amps5: "",
        press_no_temp5: "",
        press_no_hydraulic_pressure5: "",
        digestor_temp6: "",
        digestor_amps6: "",
        press_no_temp6: "",
        press_no_hydraulic_pressure6: "",
        cake_breake_conveyor_no1_amps: "",
        cake_breake_conveyor_no2_amps: "",
        total_ffb_cages_or_qty_processed: "",
        start_time1: "",
        stop_time1: "",
        total_hours1: "",
        error_msg1: "",

        start_time2: "",
        stop_time2: "",
        total_hours2: "",
        error_msg2: "",

        start_time3: "",
        stop_time3: "",
        total_hours3: "",
        error_msg3: "",

        start_time4: "",
        stop_time4: "",
        total_hours4: "",
        start_time5: "",
        stop_time5: "",
        total_hours5: "",
        start_time6: "",
        stop_time6: "",
        total_hours6: "",
        break_down_hours_from: "",
        break_down_hours_to: "",
        reason_or_rectification: "",
        remarks: "",
      },
      maximizedToggle: true,
      visible: false,
      small: false,
      showMillDoc: false,
      errorMessages: {
        error_msg1: "",
        error_msg2: "",
        error_msg3: "",
        error_msg4: "",
        error_msg5: "",
        error_msg6: "",
        error_msg7: "",
      },
      todayCompletedShiftDetailsOfPressStaionLog: [],
    };
  },
  async created() {
    this.UserInfo = this.GetUserInfo();
    this.db = await this.initDB();
  },
  mounted() {
    this.startClock();
    // this.getTodayCompletedShiftDetails();
  },
computed: {
    unaddedBreakdownDetailsExist() {
    return (
      this.pressStationForm.breakDownTime !== '' ||
      this.pressStationForm.breakDownDescription !== '' ||
      this.pressStationForm.breakDownActionTaken !== ''
    );
  }
  },
  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncPressStationFormData"]),
    showErrorMsg(index) {
      this.$set(
        this.errorMessages,
        `error_msg${index}`,
        "Stop time must be greater"
      );
    },

    addDetails() {
  // Validate fields before adding
  if (!this.pressStationForm.break_down_hours_from || 
      !this.pressStationForm.break_down_hours_to || 
      !this.pressStationForm.reason_or_rectification) {
    this.$q.notify({
      type: 'negative',
      message: 'Please fill all breakdown details before adding'
    });
    return;
  }

  // Calculate the next index (handle case where breakDownDetailsArray might be empty)
  const nextIndex = this.pressStationForm.breakDownDetailsArray.length > 0 
    ? Math.max(...this.pressStationForm.breakDownDetailsArray.map(item => item.index)) + 1
    : 1;

  // Add the new breakdown detail
  this.pressStationForm.breakDownDetailsArray.push({
    index: nextIndex,
    break_down_hours_from: this.pressStationForm.break_down_hours_from,
    break_down_hours_to: this.pressStationForm.break_down_hours_to,
    reason_or_rectification: this.pressStationForm.reason_or_rectification,
  });

  // Reset the form fields
  this.pressStationForm.break_down_hours_from = '';
  this.pressStationForm.break_down_hours_to = '';
  this.pressStationForm.reason_or_rectification = '';

  // Optional: Show success notification
  this.$q.notify({
    type: 'positive',
    message: 'Breakdown detail added successfully'
  });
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
          this.pressStationForm.breakDownDetailsArray.splice(index, 1);
          this.$q.notify({
            type: "positive",
            message: "Breakdown detail deleted successfully",
          });
        });
    },

    onTimeAlert(value, index) {
      const startTime = this.pressStationForm[`break_down_hours_from`];
      const stopTime = this.pressStationForm[`break_down_hours_to`];
      if (startTime && stopTime) {
        const start = this.parseTime(startTime);
        const end = this.parseTime(stopTime);
        // Calculate the time difference in minutes
        if (end < start) {
          this.showErrorMsg(index);
          return;
        } else {
          this.$set(this.errorMessages, `error_msg${index}`, "");
        }
      }
    },

    //when time change
    onTimeChange(value, index) {
      this.calculateTimeDifference(index); // Call your existing method
    },

    //calculate difference of time

    calculateTimeDifference(index) {
      const startTime = this.pressStationForm[`start_time${index}`];
      const stopTime = this.pressStationForm[`stop_time${index}`];

      if (stopTime) {
        this.pressStationForm[`total_hours${index}`] = "";
      }

      if (startTime && stopTime) {
        const start = this.parseTime(startTime);
        const end = this.parseTime(stopTime);

        // Calculate the time difference in minutes
        let diffInMinutes;
        if (end < start) {
          this.showErrorMsg(index);
          return;
        } else {
          // Normal case where end time is after start time
          this.$set(this.errorMessages, `error_msg${index}`, "");
          diffInMinutes =
            end.getHours() * 60 +
            end.getMinutes() -
            (start.getHours() * 60 + start.getMinutes());
        }

        // Convert the difference into hours and minutes
        let hours = Math.floor(diffInMinutes / 60);
        let minutes = Math.floor(diffInMinutes % 60);

        // Format hours and minutes with leading zeroes
        const formattedHours = String(hours).padStart(2, "0");
        const formattedMinutes = String(minutes).padStart(2, "0");

        // Update the total_hours field in the form
        this.pressStationForm[
          `total_hours${index}`
        ] = `${formattedHours}:${formattedMinutes}`;
      } else {
        // Clear the total_hours field if either time is empty
        this.pressStationForm[`total_hours${index}`] = "";
      }
    },

    parseTime(timeString) {
      const [hours, minutes] = timeString.split(":").map(Number);
      const date = new Date();
      date.setHours(hours);
      date.setMinutes(minutes);
      return date;
    },

    showTimePicker(index) {
      this.$refs[`timePopup${index}`].show();
    },

    showTimePicker2(index) {
      this.$refs[`timePopup${index + 1}`].show(); // +1 to reference the stop time popup
    },
    async syncPressStationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncPressStationFormData();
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
      this.pressStationForm.dateTime = this.getCurrentTime(); // Set initial time
      setInterval(() => {
        this.pressStationForm.dateTime = this.getCurrentTime(); // Update time every second
      }, 1000); // Update every 1 second
    },

    async PressStationLogOnSubmit() {
      let userDetailsData = JSON.parse(localStorage.getItem("userDetails"));

      const TotalPressStationLogDetails = {
        ...this.pressStationForm,
        ...userDetailsData,
      };

      const validate = await this.$refs.pressForm.validate();
      if (validate) {

        if (this.unaddedBreakdownDetailsExist && this.pressStationForm.breakDownDetailsArray.length===0) {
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
              "http://localhost/pflipalmpg/web-services/MillOperations/pressStaionLogEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(TotalPressStationLogDetails),
              }
            );

            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "✔ Press Station Details Submitted",
                color: "positive", // optional: 'positive', 'negative', 'warning', 'info'
                position: "top", // optional: 'top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left', 'center'
                timeout: 2000, // optional: milliseconds, set to 0 to disable auto-close
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ], // optional: actions to display in the notification
              });
              // this.PressStationLogOnReset();
              // await this.getTodayCompletedShiftDetails();
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "❌ Press Station Details Submission Failed",
                color: "negative", // optional: 'positive', 'negative', 'warning', 'info'
                position: "top", // optional: 'top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left', 'center'
                timeout: 2000, // optional: milliseconds, set to 0 to disable auto-close
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ], // optional: actions to display in the notification
              });
              // this.PressStationLogOnReset();
            }
          } else {
            this.PressStationDataSaveToIndexedDB(TotalPressStationLogDetails);
          }
        } catch (error) {
          Notify.create({
            message: "Error while uploading",
            color: "negative", // optional: 'positive', 'negative', 'warning', 'info'
            position: "top", // optional: 'top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left', 'center'
            timeout: 2000, // optional: milliseconds, set to 0 to disable auto-close
            actions: [{ label: "Dismiss", color: "white", handler: () => {} }], // optional: actions to display in the notification
          });
          // this.PressStationLogOnReset();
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

    PressStationDataSaveToIndexedDB(data) {
      console.log("data", data);
      const transactionPressStation = this.db.transaction(
        ["pressStationFormData"],
        "readwrite"
      );
      const objectStore = transactionPressStation.objectStore(
        "pressStationFormData"
      );
      objectStore.add(data);

      transactionPressStation.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionPressStation.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      // this.PressStationLogOnReset();
    },
    PressStationLogOnReset() {
      this.pressStationForm.shift = "";
      this.pressStationForm.breakDownDetailsArray = [],
      this.pressStationForm.dateTime = "";
      this.pressStationForm.sfb_conveyor1 = "";
      this.pressStationForm.sfb_conveyor2 = "";
      this.pressStationForm.strip_no1 = "";
      this.pressStationForm.strip_no2 = "";
      this.pressStationForm.strip_no3 = "";
      this.pressStationForm.fruit_elevator1 = "";
      this.pressStationForm.fruit_elevator2 = "";
      this.pressStationForm.fruit_elevator3 = "";
      this.pressStationForm.digestor_temp1 = "";
      this.pressStationForm.digestor_amps1 = "";
      this.pressStationForm.press_no_temp1 = "";
      this.pressStationForm.press_no_hydraulic_pressure1 = "";
      this.pressStationForm.digestor_temp2 = "";
      this.pressStationForm.digestor_amps2 = "";
      this.pressStationForm.press_no_temp2 = "";
      this.pressStationForm.press_no_hydraulic_pressure2 = "";
      this.pressStationForm.digestor_temp3 = "";
      this.pressStationForm.digestor_amps3 = "";
      this.pressStationForm.press_no_temp3 = "";
      this.pressStationForm.press_no_hydraulic_pressure3 = "";
      this.pressStationForm.digestor_temp4 = "";
      this.pressStationForm.digestor_amps4 = "";
      this.pressStationForm.press_no_temp4 = "";
      this.pressStationForm.press_no_hydraulic_pressure4 = "";
      this.pressStationForm.digestor_temp5 = "";
      this.pressStationForm.digestor_amps5 = "";
      this.pressStationForm.press_no_temp5 = "";
      this.pressStationForm.press_no_hydraulic_pressure5 = "";
      this.pressStationForm.digestor_temp6 = "";
      this.pressStationForm.digestor_amps6 = "";
      this.pressStationForm.press_no_temp6 = "";
      this.pressStationForm.press_no_hydraulic_pressure6 = "";
      this.pressStationForm.cake_breake_conveyor_no1_amps = "";
      this.pressStationForm.cake_breake_conveyor_no2_amps = "";
      this.pressStationForm.total_ffb_cages_or_qty_processed = "";
      this.pressStationForm.start_time1 = "";
      this.pressStationForm.stop_time1 = "";
      this.pressStationForm.total_hours1 = "";
      this.pressStationForm.start_time2 = "";
      this.pressStationForm.stop_time2 = "";
      this.pressStationForm.total_hours2 = "";
      this.pressStationForm.start_time3 = "";
      this.pressStationForm.stop_time3 = "";
      this.pressStationForm.total_hours3 = "";
      this.pressStationForm.start_time4 = "";
      this.pressStationForm.stop_time4 = "";
      this.pressStationForm.total_hours4 = "";
      this.pressStationForm.start_time5 = "";
      this.pressStationForm.stop_time5 = "";
      this.pressStationForm.total_hours5 = "";
      this.pressStationForm.start_time6 = "";
      this.pressStationForm.stop_time6 = "";
      this.pressStationForm.total_hours6 = "";
      this.pressStationForm.break_down_hours_from = "";
      this.pressStationForm.break_down_hours_to = "";
      this.pressStationForm.reason_or_rectification = "";
      this.pressStationForm.remarks = "";

      this.$nextTick(() => {
        this.$refs.pressForm.resetValidation();
      });
    },

    // sync process methods

    // completed Shift details

    async getTodayCompletedShiftDetails() {
      let user = JSON.parse(localStorage.getItem("userDetails"));

      const response = await fetch(
        `http://localhost/pflipalmpg/web-services/MillOperations//pressStaionLogReportDataForTheDay.php?date=${this.pressStationForm.date}&plant_code=${user.plant_code}&state_code=${user.state_code}`
      );

      const responseDataArray = await response.json();
      this.todayCompletedShiftDetailsOfPressStaionLog = responseDataArray;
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
</style>
