<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        ETP PROCESSING LOG SHEET
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncEtpProcessingData()"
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
      <q-form ref="ETPForm" class="BlFrm">
        <div class="split-container">
          <div class="left-container"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="etpProcessingForm[`date`]"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="etpProcessingForm[`date`]">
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

        <div class="flex flex-center" style="margin-top: 20px">
          <table class="long-feilds" style="width: 1000px">
            <thead>
              <tr>
                <th colspan="1">Sl. No.</th>
                <th>NAME OF EQUIPMENT</th>
                <th colspan="1">STARTING TIME</th>
                <th colspan="1">STOPPING TIME</th>
                <th colspan="1">NO OF HOURS OPERATED</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>OIL & GREASE TRAP</td>
                <td>
                  <!-- <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    ref="OilGreaseTrapStartingTimeInput"
                    dense
                    outlined
                    v-model="etpProcessingForm.oil_grease_trap_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('OilGreaseTrapStartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="OilGreaseTrapStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.oil_grease_trap_starting_time
                            "
                              ref="OilGreaseTrapStartingTime"

                            @input="
                              calculateOperatingHours(
                                'oil_grease_trap_starting_time',
                                'oil_grease_trap_stopping_time',
                                'oil_grease_trap_no_of_hours_operated'
                              )
                            "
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
                  </q-input> -->

                  <q-input
  class="TwoTimeInpts"
  label="Starting Time"
  ref="OilGreaseTrapStartingTimeInput"
  dense
  outlined
  v-model="etpProcessingForm.oil_grease_trap_starting_time"
  :rules="[required('field')]"
  @click="showTimePicker('OilGreaseTrapStartingTimePopup')"
>
  <template v-slot:append>
    <q-icon name="access_time" class="cursor-pointer">
      <q-popup-proxy
        cover
        ref="OilGreaseTrapStartingTimePopup"  
        transition-show="scale"
        transition-hide="scale"
      >
        <q-time
          v-model="etpProcessingForm.oil_grease_trap_starting_time"
          @input="calculateOperatingHours(
            'oil_grease_trap_starting_time',
            'oil_grease_trap_stopping_time',
            'oil_grease_trap_no_of_hours_operated'
          )"
        >
          <div class="row items-center justify-end">
            <q-btn v-close-popup label="Close" color="primary" flat />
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.oil_grease_trap_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('OilGreaseTrapStoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="OilGreaseTrapStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.oil_grease_trap_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'oil_grease_trap_starting_time',
                                'oil_grease_trap_stopping_time',
                                'oil_grease_trap_no_of_hours_operated'
                              )
                            "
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
                    v-if="errorMessages[`oil_grease_trap_stopping_time_error`]"
                    >{{
                      errorMessages[`oil_grease_trap_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.oil_grease_trap_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange('oil_grease_trap_no_of_hours_operated'),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>EQUILISATION TANK BLOWER NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_blower_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankBlowerNo1StartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankBlowerNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_blower_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_blower_no_1_starting_time',
                                'equilisation_tank_blower_no_1_stopping_time',
                                'equilisation_tank_blower_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_blower_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankBlowerNo1StoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankBlowerNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_blower_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_blower_no_1_starting_time',
                                'equilisation_tank_blower_no_1_stopping_time',
                                'equilisation_tank_blower_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `equilisation_tank_blower_no_1_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `equilisation_tank_blower_no_1_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.equilisation_tank_blower_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'equilisation_tank_blower_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    outlined
                    label="Total Hours"
                    readonly
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>EQUILISATION TANK BLOWER NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_blower_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankBlowerNo2StartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankBlowerNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_blower_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_blower_no_2_starting_time',
                                'equilisation_tank_blower_no_2_stopping_time',
                                'equilisation_tank_blower_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_blower_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankBlowerNo2StoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankBlowerNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_blower_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_blower_no_2_starting_time',
                                'equilisation_tank_blower_no_2_stopping_time',
                                'equilisation_tank_blower_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `equilisation_tank_blower_no_2_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `equilisation_tank_blower_no_2_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.equilisation_tank_blower_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'equilisation_tank_blower_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>EQUILISATION TANK PUMP NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_pump_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankPumpNo1StartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankPumpNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_pump_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_pump_no_1_starting_time',
                                'equilisation_tank_pump_no_1_stopping_time',
                                'equilisation_tank_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_pump_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankPumpNo1StoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankPumpNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_pump_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_pump_no_1_starting_time',
                                'equilisation_tank_pump_no_1_stopping_time',
                                'equilisation_tank_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `equilisation_tank_pump_no_1_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `equilisation_tank_pump_no_1_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.equilisation_tank_pump_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'equilisation_tank_pump_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>5</td>
                <td>EQUILISATION TANK PUMP NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_pump_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankPumpNo2StartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankPumpNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_pump_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_pump_no_2_starting_time',
                                'equilisation_tank_pump_no_2_stopping_time',
                                'equilisation_tank_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.equilisation_tank_pump_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('EquilisationTankPumpNo2StopingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EquilisationTankPumpNo2StopingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.equilisation_tank_pump_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'equilisation_tank_pump_no_2_starting_time',
                                'equilisation_tank_pump_no_2_stopping_time',
                                'equilisation_tank_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `equilisation_tank_pump_no_2_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `equilisation_tank_pump_no_2_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.equilisation_tank_pump_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'equilisation_tank_pump_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    outlined
                    label="Total Hours"
                    readonly
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>6</td>
                <td>COOLING TOWER PUMP NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.cooling_tower_pump_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('CoolingTowerPumpNo1StartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CoolingTowerPumpNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cooling_tower_pump_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cooling_tower_pump_no_1_starting_time',
                                'cooling_tower_pump_no_1_stopping_time',
                                'cooling_tower_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.cooling_tower_pump_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('CoolingTowerPumpNo1StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CoolingTowerPumpNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cooling_tower_pump_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cooling_tower_pump_no_1_starting_time',
                                'cooling_tower_pump_no_1_stopping_time',
                                'cooling_tower_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `cooling_tower_pump_no_1_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `cooling_tower_pump_no_1_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.cooling_tower_pump_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'cooling_tower_pump_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    outlined
                    label="Total Hours"
                    readonly
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>7</td>
                <td>COOLING TOWER PUMP NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.cooling_tower_pump_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('CoolingTowerPumpNo2StartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CoolingTowerPumpNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cooling_tower_pump_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cooling_tower_pump_no_2_starting_time',
                                'cooling_tower_pump_no_2_stopping_time',
                                'cooling_tower_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.cooling_tower_pump_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('CoolingTowerPumpNo2StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CoolingTowerPumpNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cooling_tower_pump_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cooling_tower_pump_no_2_starting_time',
                                'cooling_tower_pump_no_2_stopping_time',
                                'cooling_tower_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `cooling_tower_pump_no_2_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `cooling_tower_pump_no_2_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.cooling_tower_pump_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'cooling_tower_pump_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>8</td>
                <td>PRE HEAT EXCHANGER NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.pre_heat_exchanger_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('PreHeatExchangerNo1StartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PreHeatExchangerNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.pre_heat_exchanger_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'pre_heat_exchanger_no_1_starting_time',
                                'pre_heat_exchanger_no_1_stopping_time',
                                'pre_heat_exchanger_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.pre_heat_exchanger_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('PreHeatExchangerNo1StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PreHeatExchangerNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.pre_heat_exchanger_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'pre_heat_exchanger_no_1_starting_time',
                                'pre_heat_exchanger_no_1_stopping_time',
                                'pre_heat_exchanger_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `pre_heat_exchanger_no_1_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `pre_heat_exchanger_no_1_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.pre_heat_exchanger_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'pre_heat_exchanger_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    outlined
                    label="Total Hours"
                    readonly
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>9</td>
                <td>PRE HEAT EXCHANGER NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.pre_heat_exchanger_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('PreHeatExchangerNo2StartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PreHeatExchangerNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.pre_heat_exchanger_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'pre_heat_exchanger_no_2_starting_time',
                                'pre_heat_exchanger_no_2_stopping_time',
                                'pre_heat_exchanger_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.pre_heat_exchanger_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('PreHeatExchangerNo2StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PreHeatExchangerNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.pre_heat_exchanger_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'pre_heat_exchanger_no_2_starting_time',
                                'pre_heat_exchanger_no_2_stopping_time',
                                'pre_heat_exchanger_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `pre_heat_exchanger_no_2_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `pre_heat_exchanger_no_2_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.pre_heat_exchanger_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'pre_heat_exchanger_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>10</td>
                <td>PRIMARY CLARIFIER MECHANISM</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.primary_clarifier_mechanism_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('PrimaryClarifierMechanismStartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PrimaryClarifierMechanismStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.primary_clarifier_mechanism_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'primary_clarifier_mechanism_starting_time',
                                'primary_clarifier_mechanism_stopping_time',
                                'primary_clarifier_mechanism_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.primary_clarifier_mechanism_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('PrimaryClarifierMechanismStoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PrimaryClarifierMechanismStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.primary_clarifier_mechanism_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'primary_clarifier_mechanism_starting_time',
                                'primary_clarifier_mechanism_stopping_time',
                                'primary_clarifier_mechanism_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `primary_clarifier_mechanism_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `primary_clarifier_mechanism_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.primary_clarifier_mechanism_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'primary_clarifier_mechanism_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    outlined
                    label="Total Hours"
                    readonly
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>11</td>
                <td>PRIMARY CLARIFIER SLUDGE PUMP</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.primary_clarifier_sludge_pump_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'PrimaryClarifierSludgePumpStartingingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PrimaryClarifierSludgePumpStartingingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.primary_clarifier_sludge_pump_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'primary_clarifier_sludge_pump_starting_time',
                                'primary_clarifier_sludge_pump_stopping_time',
                                'primary_clarifier_sludge_pump_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.primary_clarifier_sludge_pump_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('PrimaryClarifierSludgePumpStoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="PrimaryClarifierSludgePumpStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.primary_clarifier_sludge_pump_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'primary_clarifier_sludge_pump_starting_time',
                                'primary_clarifier_sludge_pump_stopping_time',
                                'primary_clarifier_sludge_pump_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `primary_clarifier_sludge_pump_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `primary_clarifier_sludge_pump_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.primary_clarifier_sludge_pump_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'primary_clarifier_sludge_pump_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>12</td>
                <td>BUFFER TANK PUMP NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.buffer_tank_pump_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('BufferTankPumpNo1StartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="BufferTankPumpNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.buffer_tank_pump_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'buffer_tank_pump_no_1_starting_time',
                                'buffer_tank_pump_no_1_stopping_time',
                                'buffer_tank_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.buffer_tank_pump_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('BufferTankPumpNo1StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="BufferTankPumpNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.buffer_tank_pump_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'buffer_tank_pump_no_1_starting_time',
                                'buffer_tank_pump_no_1_stopping_time',
                                'buffer_tank_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[`buffer_tank_pump_no_1_stopping_time_error`]
                    "
                    >{{
                      errorMessages[`buffer_tank_pump_no_1_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.buffer_tank_pump_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'buffer_tank_pump_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>13</td>
                <td>BUFFER TANK PUMP NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.buffer_tank_pump_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('BufferTankPumpNo2StartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="BufferTankPumpNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.buffer_tank_pump_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'buffer_tank_pump_no_2_starting_time',
                                'buffer_tank_pump_no_2_stopping_time',
                                'buffer_tank_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.buffer_tank_pump_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('BufferTankPumpNo2StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="BufferTankPumpNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.buffer_tank_pump_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'buffer_tank_pump_no_2_starting_time',
                                'buffer_tank_pump_no_2_stopping_time',
                                'buffer_tank_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[`buffer_tank_pump_no_2_stopping_time_error`]
                    "
                    >{{
                      errorMessages[`buffer_tank_pump_no_2_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.buffer_tank_pump_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'buffer_tank_pump_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>14</td>
                <td>DIGESTER AGITATOR</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.digester_agitator_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('DigesterAgitatorStartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="DigesterAgitatorStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.digester_agitator_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'digester_agitator_starting_time',
                                'digester_agitator_stopping_time',
                                'digester_agitator_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.digester_agitator_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('DigesterAgitorStoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="DigesterAgitorStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.digester_agitator_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'digester_agitator_starting_time',
                                'digester_agitator_stopping_time',
                                'digester_agitator_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[`digester_agitator_stopping_time_error`]
                    "
                    >{{
                      errorMessages[`digester_agitator_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.digester_agitator_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange.digester_agitator_no_of_hours_operated,
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>15</td>
                <td>LAMELLA CLARIFIER RECIRCULATION PUMP</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.lamella_clarifier_recirculation_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'LamellaClarifierRecirculationStartingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="LamellaClarifierRecirculationStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.lamella_clarifier_recirculation_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'lamella_clarifier_recirculation_starting_time',
                                'lamella_clarifier_recirculation_stopping_time',
                                'lamella_clarifier_recirculation_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.lamella_clarifier_recirculation_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'LamellaClarifierRecirculationStoppingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="LamellaClarifierRecirculationStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.lamella_clarifier_recirculation_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'lamella_clarifier_recirculation_starting_time',
                                'lamella_clarifier_recirculation_stopping_time',
                                'lamella_clarifier_recirculation_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `lamella_clarifier_recirculation_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `lamella_clarifier_recirculation_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.lamella_clarifier_recirculation_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'lamella_clarifier_recirculation_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>16</td>
                <td>CAT-A AERATORS</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.cat_a_aerators_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('CatAAeratorsStartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CatAAeratorsStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cat_a_aerators_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cat_a_aerators_starting_time',
                                'cat_a_aerators_stopping_time',
                                'cat_a_aerators_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.cat_a_aerators_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('CatAAeratorsStoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CatAAeratorsStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cat_a_aerators_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cat_a_aerators_starting_time',
                                'cat_a_aerators_stopping_time',
                                'cat_a_aerators_no_of_hours_operated'
                              )
                            "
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
                    v-if="errorMessages[`cat_a_aerators_stopping_time_error`]"
                    >{{
                      errorMessages[`cat_a_aerators_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.cat_a_aerators_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange('cat_a_aerators_no_of_hours_operated'),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>17</td>
                <td>CAT-B AERATORS</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.cat_b_aerators_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('CatBAeratorsStartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CatBAeratorsStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cat_b_aerators_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cat_b_aerators_starting_time',
                                'cat_b_aerators_stopping_time',
                                'cat_b_aerators_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.cat_b_aerators_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('CatBAeratorsStoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="CatBAeratorsStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.cat_b_aerators_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'cat_b_aerators_starting_time',
                                'cat_b_aerators_stopping_time',
                                'cat_b_aerators_no_of_hours_operated'
                              )
                            "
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
                    v-if="errorMessages[`cat_b_aerators_stopping_time_error`]"
                    >{{
                      errorMessages[`cat_b_aerators_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.cat_b_aerators_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange('cat_b_aerators_no_of_hours_operated'),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>18</td>
                <td>SECONDARY CLARIFIER-A MECHANISM</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_mechanism_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('SecondaryClarifierAMechanismStartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierAMechanismStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_a_mechanism_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_a_mechanism_starting_time',
                                'secondary_clarifier_a_mechanism_stopping_time',
                                'secondary_clarifier_a_mechanism_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_mechanism_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('SecondaryClarifierAMechanismStoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierAMechanismStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_a_mechanism_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_a_mechanism_starting_time',
                                'secondary_clarifier_a_mechanism_stopping_time',
                                'secondary_clarifier_a_mechanism_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `secondary_clarifier_a_mechanism_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `secondary_clarifier_a_mechanism_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_mechanism_no_of_hours_operated
                    "
                    :rules="[requiredRange('StoppingTime')]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>19</td>
                <td>SECONDARY CLARIFIER-A SLUDGE PUMP NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_sludge_pump_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierASludgePumpNo1StartingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierASludgePumpNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_a_sludge_pump_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_a_sludge_pump_no_1_starting_time',
                                'secondary_clarifier_a_sludge_pump_no_1_stopping_time',
                                'secondary_clarifier_a_sludge_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_sludge_pump_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierASludgePumpNo1StoppingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierASludgePumpNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_a_sludge_pump_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_a_sludge_pump_no_1_starting_time',
                                'secondary_clarifier_a_sludge_pump_no_1_stopping_time',
                                'secondary_clarifier_a_sludge_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `secondary_clarifier_a_sludge_pump_no_1_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `secondary_clarifier_a_sludge_pump_no_1_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_sludge_pump_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'secondary_clarifier_a_sludge_pump_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>20</td>
                <td>SECONDARY CLARIFIER-A SLUDGE PUMP NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_sludge_pump_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierASludgePumpNo2StartingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierASludgePumpNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_a_sludge_pump_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_a_sludge_pump_no_2_starting_time',
                                'secondary_clarifier_a_sludge_pump_no_2_stopping_time',
                                'secondary_clarifier_a_sludge_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_sludge_pump_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierASludgePumpNo2StoppingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierASludgePumpNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_a_sludge_pump_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_a_sludge_pump_no_2_starting_time',
                                'secondary_clarifier_a_sludge_pump_no_2_stopping_time',
                                'secondary_clarifier_a_sludge_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `secondary_clarifier_a_sludge_pump_no_2_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `secondary_clarifier_a_sludge_pump_no_2_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.secondary_clarifier_a_sludge_pump_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'secondary_clarifier_a_sludge_pump_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>21</td>
                <td>EAT-AERATORS</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.eat_aerators_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('EatAeratorsStartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EatAeratorsStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.eat_aerators_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'eat_aerators_starting_time',
                                'eat_aerators_stopping_time',
                                'eat_aerators_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.eat_aerators_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('EatAeratorsStoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="EatAeratorsStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.eat_aerators_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'eat_aerators_starting_time',
                                'eat_aerators_stopping_time',
                                'eat_aerators_no_of_hours_operated'
                              )
                            "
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
                    v-if="errorMessages[`eat_aerators_stopping_time_error`]"
                    >{{
                      errorMessages[`eat_aerators_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.eat_aerators_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange('eat_aerators_no_of_hours_operated'),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>22</td>
                <td>SECONDARY CLARIFIER-B MECHANISM</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_mechanism_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('SecondaryClarifierBMechanismStartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierBMechanismStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_b_mechanism_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_b_mechanism_starting_time',
                                'secondary_clarifier_b_mechanism_stopping_time',
                                'secondary_clarifier_b_mechanism_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_mechanism_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('SecondaryClarifierBMechanismStoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierBMechanismStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_b_mechanism_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_b_mechanism_starting_time',
                                'secondary_clarifier_b_mechanism_stopping_time',
                                'secondary_clarifier_b_mechanism_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `secondary_clarifier_b_mechanism_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `secondary_clarifier_b_mechanism_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_mechanism_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'secondary_clarifier_b_mechanism_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>23</td>
                <td>SECONDARY CLARIFIER-B SLUDGE PUMP NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_sludge_pump_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierBSludgePumpNo1StartingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierBSludgePumpNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_b_sludge_pump_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_b_sludge_pump_no_1_starting_time',
                                'secondary_clarifier_b_sludge_pump_no_1_stopping_time',
                                'secondary_clarifier_b_sludge_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_sludge_pump_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierBSludgePumpNo1StoppingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierBSludgePumpNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_b_sludge_pump_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_b_sludge_pump_no_1_starting_time',
                                'secondary_clarifier_b_sludge_pump_no_1_stopping_time',
                                'secondary_clarifier_b_sludge_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `secondary_clarifier_b_sludge_pump_no_1_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `secondary_clarifier_b_sludge_pump_no_1_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_sludge_pump_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'secondary_clarifier_b_sludge_pump_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>24</td>
                <td>SECONDARY CLARIFIER-B SLUDGE PUMP NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_sludge_pump_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierBSludgePumpNo2StartingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierBSludgePumpNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_b_sludge_pump_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_b_sludge_pump_no_2_starting_time',
                                'secondary_clarifier_b_sludge_pump_no_2_stopping_time',
                                'secondary_clarifier_b_sludge_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_sludge_pump_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker(
                        'SecondaryClarifierBSludgePumpNo2StoppingTime'
                      )
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="SecondaryClarifierBSludgePumpNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.secondary_clarifier_b_sludge_pump_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'secondary_clarifier_b_sludge_pump_no_2_starting_time',
                                'secondary_clarifier_b_sludge_pump_no_2_stopping_time',
                                'secondary_clarifier_b_sludge_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `secondary_clarifier_b_sludge_pump_no_2_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `secondary_clarifier_b_sludge_pump_no_2_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.secondary_clarifier_b_sludge_pump_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'secondary_clarifier_b_sludge_pump_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>25</td>
                <td>FLASH MIXER DOSING PUMP</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.flash_mixer_dosing_pump_starting_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('FlashMixerDosingPumpStartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="FlashMixerDosingPumpStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.flash_mixer_dosing_pump_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'flash_mixer_dosing_pump_starting_time',
                                'flash_mixer_dosing_pump_stopping_time',
                                'flash_mixer_dosing_pump_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.flash_mixer_dosing_pump_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="showTimePicker('FlashMixerDosingPumpStoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="FlashMixerDosingPumpStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.flash_mixer_dosing_pump_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'flash_mixer_dosing_pump_starting_time',
                                'flash_mixer_dosing_pump_stopping_time',
                                'flash_mixer_dosing_pump_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `flash_mixer_dosing_pump_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `flash_mixer_dosing_pump_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.flash_mixer_dosing_pump_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'flash_mixer_dosing_pump_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>26</td>
                <td>CLARIFLOCULATOR MECHANISM</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.clarifloculator_mechanism_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('ClarifloculaotrMechanismStaringTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="ClarifloculaotrMechanismStaringTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.clarifloculator_mechanism_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'clarifloculator_mechanism_starting_time',
                                'clarifloculator_mechanism_stopping_time',
                                'clarifloculator_mechanism_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.clarifloculator_mechanism_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('ClarifloculaotrMechanismStoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="ClarifloculaotrMechanismStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.clarifloculator_mechanism_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'clarifloculator_mechanism_starting_time',
                                'clarifloculator_mechanism_stopping_time',
                                'clarifloculator_mechanism_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `clarifloculator_mechanism_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `clarifloculator_mechanism_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.clarifloculator_mechanism_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'clarifloculator_mechanism_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>27</td>
                <td>FINAL OUT LET TANK PUMP NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.final_out_let_tank_pump_no_1_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('FinalOutLetTankPumpNo1StartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="FinalOutLetTankPumpNo1StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.final_out_let_tank_pump_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'final_out_let_tank_pump_no_1_starting_time',
                                'final_out_let_tank_pump_no_1_stopping_time',
                                'final_out_let_tank_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.final_out_let_tank_pump_no_1_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('FinalOutLetTankPumpNo1StoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="FinalOutLetTankPumpNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.final_out_let_tank_pump_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'final_out_let_tank_pump_no_1_starting_time',
                                'final_out_let_tank_pump_no_1_stopping_time',
                                'final_out_let_tank_pump_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `final_out_let_tank_pump_no_1_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `final_out_let_tank_pump_no_1_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.final_out_let_tank_pump_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'final_out_let_tank_pump_no_1_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>28</td>
                <td>FINAL OUTLET TANK PUMP NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.final_outlet_tank_pump_no_2_starting_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('FinalOutLetTankPumpNo2StartingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="FinalOutLetTankPumpNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.final_outlet_tank_pump_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'final_outlet_tank_pump_no_2_starting_time',
                                'final_outlet_tank_pump_no_2_stopping_time',
                                'final_outlet_tank_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="
                      etpProcessingForm.final_outlet_tank_pump_no_2_stopping_time
                    "
                    :rules="[required('field')]"
                    @click="
                      showTimePicker('FinalOutletTankPumpNo2StoppingTime')
                    "
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="FinalOutletTankPumpNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.final_outlet_tank_pump_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'final_outlet_tank_pump_no_2_starting_time',
                                'final_outlet_tank_pump_no_2_stopping_time',
                                'final_outlet_tank_pump_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="
                      errorMessages[
                        `final_outlet_tank_pump_no_2_stopping_time_error`
                      ]
                    "
                    >{{
                      errorMessages[
                        `final_outlet_tank_pump_no_2_stopping_time_error`
                      ]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.final_outlet_tank_pump_no_2_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange(
                        'final_outlet_tank_pump_no_2_no_of_hours_operated'
                      ),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>29</td>
                <td>DECANTER NO.1</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.decanter_no_1_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('DecanterNo1StaringTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="DecanterNo1StaringTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.decanter_no_1_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'decanter_no_1_starting_time',
                                'decanter_no_1_stopping_time',
                                'decanter_no_1_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.decanter_no_1_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('DecanterNo1StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="DecanterNo1StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.decanter_no_1_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'decanter_no_1_starting_time',
                                'decanter_no_1_stopping_time',
                                'decanter_no_1_no_of_hours_operated'
                              )
                            "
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
                    v-if="errorMessages[`decanter_no_1_stopping_time_error`]"
                    >{{
                      errorMessages[`decanter_no_1_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.decanter_no_1_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange('decanter_no_1_no_of_hours_operated'),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>30</td>
                <td>DECANTER NO.2</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.decanter_no_2_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('DecanterNo2StartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="DecanterNo2StartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.decanter_no_2_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'decanter_no_2_starting_time',
                                'decanter_no_2_stopping_time',
                                'decanter_no_2_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.decanter_no_2_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('DecanterNo2StoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="DecanterNo2StoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.decanter_no_2_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'decanter_no_2_starting_time',
                                'decanter_no_2_stopping_time',
                                'decanter_no_2_no_of_hours_operated'
                              )
                            "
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
                    v-if="errorMessages[`decanter_no_2_stopping_time_error`]"
                    >{{
                      errorMessages[`decanter_no_2_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.decanter_no_2_no_of_hours_operated
                    "
                    :rules="[requiredRange('Decanter_No_2')]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td>31</td>
                <td>GAS FLARE STACK</td>
                <td>
                  <q-input
                    class="TwoTimeInpts"
                    label="Starting Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.gas_flare_stack_starting_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('GasFlareStackStartingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="GasFlareStackStartingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.gas_flare_stack_starting_time
                            "
                            @input="
                              calculateOperatingHours(
                                'gas_flare_stack_starting_time',
                                'gas_flare_stack_stopping_time',
                                'gas_flare_stack_no_of_hours_operated'
                              )
                            "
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
                    label="Stopping Time"
                    dense
                    outlined
                    v-model="etpProcessingForm.gas_flare_stack_stopping_time"
                    :rules="[required('field')]"
                    @click="showTimePicker('GasFlareStackStoppingTime')"
                  >
                    <template v-slot:append>
                      <q-icon name="access_time" class="cursor-pointer">
                        <q-popup-proxy
                          cover
                          ref="GasFlareStackStoppingTime"
                          transition-show="scale"
                          transition-hide="scale"
                        >
                          <q-time
                            v-model="
                              etpProcessingForm.gas_flare_stack_stopping_time
                            "
                            @input="
                              calculateOperatingHours(
                                'gas_flare_stack_starting_time',
                                'gas_flare_stack_stopping_time',
                                'gas_flare_stack_no_of_hours_operated'
                              )
                            "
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
                    v-if="errorMessages[`gas_flare_stack_stopping_time_error`]"
                    >{{
                      errorMessages[`gas_flare_stack_stopping_time_error`]
                    }}</span
                  >
                </td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="
                      etpProcessingForm.gas_flare_stack_no_of_hours_operated
                    "
                    :rules="[
                      requiredRange('gas_flare_stack_no_of_hours_operated'),
                    ]"
                    type="text"
                    readonly
                    outlined
                    label="Total Hours"
                    :min="0"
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
                <th></th>
                <th>INITIAL</th>
                <th>FINAL</th>
                <th>TOTAL(M<SUP>3</SUP>)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>RAW EFF READING</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.initial_raw_eff_reading"
                      :rules="[requiredRange('initial_raw_eff_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.final_raw_eff_reading"
                      :rules="[requiredRange('final_raw_eff_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.total_raw_eff_reading"
                      :rules="[requiredRange('total_raw_eff_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>POLISHING POND READING</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.initial_polishing_pond_reading"
                      :rules="[requiredRange('initial_polishing_pond_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.final_polishing_pond_reading"
                      :rules="[requiredRange('final_polishing_pond_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.total_polishing_pond_reading"
                      :rules="[requiredRange('total_polishing_pond_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>GAS FLOW METER READING</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.initial_gas_flow_meter_reading"
                      :rules="[requiredRange('initial_gas_flow_meter_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.final_gas_flow_meter_reading"
                      :rules="[requiredRange('final_gas_flow_meter_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.total_gas_flow_meter_reading"
                      :rules="[requiredRange('total_gas_flow_meter_reading')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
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
          <table
            class="long-feilds"
            style="width: 100%; min-width: 300px; table-layout: auto"
          >
            <thead>
              <tr>
                <th colspan="2">CHEMICAL CONSUMPTION</th>
                <th colspan="1">KG'S</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>POLY ELECTOLYTES</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="
                        etpProcessingForm.chemical_consumption_polyelectrolytes
                      "
                      :rules="[
                        requiredRange('chemical_consumption_polyelectrolytes'),
                      ]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.kg_polyelectrolytes"
                      :rules="[requiredRange('kg_polyelectrolytes')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>ALUM</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.chemical_consumption_alum"
                      :rules="[requiredRange('chemical_consumption_alum')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.kg_alum"
                      :rules="[requiredRange('kg_alum')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>UREA</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.chemical_consumption_urea"
                      :rules="[requiredRange('chemical_consumption_urea')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.kg_urea"
                      :rules="[requiredRange('kg_urea')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>DAP</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.chemical_consumption_dap"
                      :rules="[requiredRange('chemical_consumption_dap')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.kg_dap"
                      :rules="[requiredRange('kg_dap')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>OTHERS</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.chemical_consumption_others"
                      :rules="[requiredRange('chemical_consumption_others')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.kg_other"
                      :rules="[requiredRange('kg_other')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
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
            margin-top: 24px;
          "
        >
          <table
            class="long-feilds"
            style="width: 70%; min-width: 300px; table-layout: auto"
          >
            <thead>
              <tr>
                <th colspan="4">POWER (KWH)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td></td>

                <td>INITIAL</td>
                <td>FINAL</td>
                <td>TOTAL</td>
              </tr>
              <tr>
                <td>ENERGY METER-1 READING</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.power_energy_meter_1_initial"
                      :rules="[requiredRange('power_energy_meter_1_initial')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.power_energy_meter_1_final"
                      :rules="[requiredRange('power_energy_meter_1_final')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.power_energy_meter_1_total"
                      :rules="[requiredRange('power_energy_meter_1_total')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>ENERGY METER-2 READING</td>

                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.power_energy_meter_2_initial"
                      :rules="[requiredRange('power_energy_meter_2_initial')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.power_energy_meter_2_final"
                      :rules="[requiredRange('power_energy_meter_2_final')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
                <td>
                  <div style="display: flex; justify-content: space-between">
                    <q-input
                      style="flex: 1; margin-right: 5px"
                      dense
                      v-model="etpProcessingForm.power_energy_meter_2_total"
                      :rules="[requiredRange('power_energy_meter_2_total')]"
                      type="number"
                      outlined
                      :min="0"
                    />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="input-feilds q-mt-md">
          <span class="input-text" style="">Remarks : </span
          ><q-input
            outlined
            dense
            v-model="etpProcessingForm.remarks"
            type="textarea"
            float-label="Textarea"
            :max-height="10"
            :min-rows="2"
            style="width: 70%; margin-left: 28px"
          />
        </div>

        <div class="btns">
          <q-btn
            @click="ETPProcessingLogOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="ETPProcessingLogOnReset"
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

            <div class="text-h6">Manual ETP Processing Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/ETPProcessingLogSheet.pdf"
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
  name: "EtpProcessingLogSheet",
  data() {
    return {
      ...validations,
      date: "",
      etpProcessingForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        oil_grease_trap_starting_time: "",
        oil_grease_trap_stopping_time: "",
        oil_grease_trap_no_of_hours_operated: "",

        equilisation_tank_blower_no_1_starting_time: "",
        equilisation_tank_blower_no_1_stopping_time: "",
        equilisation_tank_blower_no_1_no_of_hours_operated: "",

        equilisation_tank_blower_no_2_starting_time: "",
        equilisation_tank_blower_no_2_stopping_time: "",
        equilisation_tank_blower_no_2_no_of_hours_operated: "",

        equilisation_tank_pump_no_1_starting_time: "",
        equilisation_tank_pump_no_1_stopping_time: "",
        equilisation_tank_pump_no_1_no_of_hours_operated: "",

        equilisation_tank_pump_no_2_starting_time: "",
        equilisation_tank_pump_no_2_stopping_time: "",
        equilisation_tank_pump_no_2_no_of_hours_operated: "",

        cooling_tower_pump_no_1_starting_time: "",
        cooling_tower_pump_no_1_stopping_time: "",
        cooling_tower_pump_no_1_no_of_hours_operated: "",

        cooling_tower_pump_no_2_starting_time: "",
        cooling_tower_pump_no_2_stopping_time: "",
        cooling_tower_pump_no_2_no_of_hours_operated: "",

        pre_heat_exchanger_no_1_starting_time: "",
        pre_heat_exchanger_no_1_stopping_time: "",
        pre_heat_exchanger_no_1_no_of_hours_operated: "",

        pre_heat_exchanger_no_2_starting_time: "",
        pre_heat_exchanger_no_2_stopping_time: "",
        pre_heat_exchanger_no_2_no_of_hours_operated: "",

        primary_clarifier_mechanism_starting_time: "",
        primary_clarifier_mechanism_stopping_time: "",
        primary_clarifier_mechanism_no_of_hours_operated: "",

        primary_clarifier_sludge_pump_starting_time: "",
        primary_clarifier_sludge_pump_stopping_time: "",
        primary_clarifier_sludge_pump_no_of_hours_operated: "",

        buffer_tank_pump_no_1_starting_time: "",
        buffer_tank_pump_no_1_stopping_time: "",
        buffer_tank_pump_no_1_no_of_hours_operated: "",

        buffer_tank_pump_no_2_starting_time: "",
        buffer_tank_pump_no_2_stopping_time: "",
        buffer_tank_pump_no_2_no_of_hours_operated: "",

        digester_agitator_starting_time: "",
        digester_agitator_stopping_time: "",
        digester_agitator_no_of_hours_operated: "",

        lamella_clarifier_recirculation_starting_time: "",
        lamella_clarifier_recirculation_stopping_time: "",
        lamella_clarifier_recirculation_no_of_hours_operated: "",

        cat_a_aerators_starting_time: "",
        cat_a_aerators_stopping_time: "",
        cat_a_aerators_no_of_hours_operated: "",

        cat_b_aerators_starting_time: "",
        cat_b_aerators_stopping_time: "",
        cat_b_aerators_no_of_hours_operated: "",

        secondary_clarifier_a_mechanism_starting_time: "",
        secondary_clarifier_a_mechanism_stopping_time: "",
        secondary_clarifier_a_mechanism_no_of_hours_operated: "",

        secondary_clarifier_a_sludge_pump_no_1_starting_time: "",
        secondary_clarifier_a_sludge_pump_no_1_stopping_time: "",
        secondary_clarifier_a_sludge_pump_no_1_no_of_hours_operated: "",

        secondary_clarifier_a_sludge_pump_no_2_starting_time: "",
        secondary_clarifier_a_sludge_pump_no_2_stopping_time: "",
        secondary_clarifier_a_sludge_pump_no_2_no_of_hours_operated: "",

        eat_aerators_starting_time: "",
        eat_aerators_stopping_time: "",
        eat_aerators_no_of_hours_operated: "",

        secondary_clarifier_b_mechanism_starting_time: "",
        secondary_clarifier_b_mechanism_stopping_time: "",
        secondary_clarifier_b_mechanism_no_of_hours_operated: "",

        secondary_clarifier_b_sludge_pump_no_1_starting_time: "",
        secondary_clarifier_b_sludge_pump_no_1_stopping_time: "",
        secondary_clarifier_b_sludge_pump_no_1_no_of_hours_operated: "",

        secondary_clarifier_b_sludge_pump_no_2_starting_time: "",
        secondary_clarifier_b_sludge_pump_no_2_stopping_time: "",
        secondary_clarifier_b_sludge_pump_no_2_no_of_hours_operated: "",

        flash_mixer_dosing_pump_starting_time: "",
        flash_mixer_dosing_pump_stopping_time: "",
        flash_mixer_dosing_pump_no_of_hours_operated: "",

        clarifloculator_mechanism_starting_time: "",
        clarifloculator_mechanism_stopping_time: "",
        clarifloculator_mechanism_no_of_hours_operated: "",

        final_out_let_tank_pump_no_1_starting_time: "",
        final_out_let_tank_pump_no_1_stopping_time: "",
        final_out_let_tank_pump_no_1_no_of_hours_operated: "",

        final_outlet_tank_pump_no_2_starting_time: "",
        final_outlet_tank_pump_no_2_stopping_time: "",
        final_outlet_tank_pump_no_2_no_of_hours_operated: "",

        decanter_no_1_starting_time: "",
        decanter_no_1_stopping_time: "",
        decanter_no_1_no_of_hours_operated: "",

        decanter_no_2_starting_time: "",
        decanter_no_2_stopping_time: "",
        decanter_no_2_no_of_hours_operated: "",

        gas_flare_stack_starting_time: "",
        gas_flare_stack_stopping_time: "",
        gas_flare_stack_no_of_hours_operated: "",

        chemical_consumption_polyelectrolytes: "",
        kg_polyelectrolytes: "",
        kg_alum: "",
        chemical_consumption_alum: "",
        chemical_consumption_urea: "",
        kg_urea: "",
        chemical_consumption_dap: "",
        kg_dap: "",
        chemical_consumption_others: "",

        // completed Above still pending below
        kg_other: "",
        initial_raw_eff_reading: "",
        final_raw_eff_reading: "",
        total_raw_eff_reading: "",
        initial_polishing_pond_reading: "",
        final_polishing_pond_reading: "",
        total_polishing_pond_reading: "",
        initial_gas_flow_meter_reading: "",
        final_gas_flow_meter_reading: "",
        total_gas_flow_meter_reading: "",
        power_energy_meter_1_initial: "",
        power_energy_meter_1_final: "",
        power_energy_meter_1_total: "",
        power_energy_meter_2_initial: "",
        power_energy_meter_2_final: "",
        power_energy_meter_2_total: "",
        remarks: "",

        // break_down_hours_from: "",
        // break_down_hours_to: "",
        // break_down_hours: "",
      },

      errorMessages: {
        oil_grease_trap_stopping_time_error: "",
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
    ...mapActions("indexedDb", ["syncEtpProcessingFormData"]),
    calculateOperatingHours(startTimeKey, stopTimeKey, resultKey) {
      const startTimeStr = this.etpProcessingForm[startTimeKey];
      const stopTimeStr = this.etpProcessingForm[stopTimeKey];

      //if user select again total should be empty
      //it will run when I choose closing time only
      if (stopTimeStr) this.etpProcessingForm[resultKey] = "";

      // Check if stop time is selected but start time is missing
      if (!startTimeStr && stopTimeStr) {
        Notify.create({
          message: `Please select a starting time.`,
          color: "negative",
          icon: "warning",
          position: "top",
        });
        return;
      }

      // Proceed only if both start and stop times are selected
      if (!startTimeStr || !stopTimeStr) {
        return; // Exit if one of the times is still missing
      }

      const start = this.parseTime(startTimeStr);
      const stop = this.parseTime(stopTimeStr);

      // Ensure stop time is after start time
      if (stop < start) {
        this.$set(
          this.errorMessages,
          `${stopTimeKey}_error`,
          "stop time must be greater"
        );
        return;
      } else {
        this.$set(this.errorMessages, `${stopTimeKey}_error`, ""); // Clear previous error
      }

      // Calculate time difference in minutes
      let diffInMinutes =
        stop.getHours() * 60 +
        stop.getMinutes() -
        (start.getHours() * 60 + start.getMinutes());

      // Convert to hours and minutes
      const hours = Math.floor(diffInMinutes / 60);
      const minutes = diffInMinutes % 60;

      // Format as "HH:mm"
      const formattedResult = `${String(hours).padStart(2, "0")}:${String(
        minutes
      ).padStart(2, "0")}`;
      this.$set(this.etpProcessingForm, resultKey, formattedResult);
    },

    // Helper function to parse time in "HH:mm" format
    parseTime(timeStr) {
      const [hours, minutes] = timeStr.split(":").map(Number);
      const date = new Date();
      date.setHours(hours);
      date.setMinutes(minutes);
      return date;
    },

    showTimePicker(refName) {
  const popup = this.$refs[refName];
  if (popup) {
    popup.show();  // This will show the popup
  } else {
    console.error(`Ref ${refName} not found.`);
  }
},

async syncEtpProcessingData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncEtpProcessingFormData();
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
      this.etpProcessingForm.dateTime = this.getCurrentTime(); // Set initial time
      setInterval(() => {
        this.etpProcessingForm.dateTime = this.getCurrentTime(); // Update time every second
      }, 1000); // Update every 1 second
    },

    async ETPProcessingLogOnSubmit() {
      let userDetailsData = JSON.parse(localStorage.getItem("userDetails"));


      const TotalEtpProcessingDetails={...userDetailsData,...this.etpProcessingForm}

      const validate = await this.$refs.ETPForm.validate();
      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/etpProcessingLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(TotalEtpProcessingDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ ETP Processing Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                // this.ETPProcessingLogOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ ETP Processing Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                // this.ETPProcessingLogOnReset();
              }
            } else {
              this.EtpProcessingDataSaveToIndexedDB(TotalEtpProcessingDetails);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            // this.ETPProcessingLogOnReset();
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

    ETPProcessingLogOnReset() {
      this.etpProcessingForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        UNIT: "",
        DeStonerfan_Amps: "",
        LTDSFan1Amps: "",
        LTDSFan2Amps: "",
        ShelltmfanAmps: "",
        HydCyclPump1Pressure: "",
        HydCyclPump1Amps: "",
        HydCyclPump2Pressure: "",
        HydCyclPump2Amps: "",
        HydCyclPump3Pressure: "",
        HydCyclPump3Amps: "",
        RippleMill1Amps: "",
        RippleMill2Amps: "",
        RippleMill3Amps: "",
        Drier1temp: "",
        Drier2temp: "",
        Drier3temp: "",
        NutelevAmp: "",
        WkereleAmps: "",
        kereleAmps: "",
        conveyourAmps: "",
        timestopping: "",
        timestarting: "",
        reason_or_rectification: "",
        Authorised: "",
        Checked: "",
        Prepaid: "",
        // break_down_hours_from: "",
        // break_down_hours_to: "",
        // break_down_hours: "",
      }; 

      
      this.$nextTick(()=>{
          this.$refs.ETPForm.resetValidation()
        })
    },
    EtpProcessingDataSaveToIndexedDB(data) {
      const transactionEtpProcessing= this.db.transaction(
        ["etpProcessingLogFormData"],
        "readwrite"
      );
      const objectStore = transactionEtpProcessing.objectStore("etpProcessingLogFormData");
      objectStore.add(data);

      transactionEtpProcessing.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionEtpProcessing.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.ETPProcessingLogOnReset();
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
