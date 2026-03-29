<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Expeller Section Log Sheet
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncExpellerSectionData()" 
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
      <q-form class="BlFrm" ref="SectionForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="expellerForm.date"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="expellerForm.date">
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
                v-model="expellerForm.shift"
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
                v-model="expellerForm.date_time"
                label="Time"
                :rules="[required('Time')]"
              >
              </q-input>
            </div>
          </div>
        </div>
        <!-- load in amps -->
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Load in AMPS</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>A1</th>
                  <th>A2</th>
                  <th>A3</th>
                  <th>A4</th>
                  <th>A5</th>
                  <th>A6</th>
                  <th>A7</th>
                  <th>A8</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.amps_a1"
                      :rules="[requiredRange('amps_a1')]"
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
                      v-model="expellerForm.amps_a2"
                      :rules="[requiredRange('amps_a2')]"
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
                      v-model="expellerForm.amps_a3"
                      :rules="[requiredRange('amps_a3')]"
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
                      v-model="expellerForm.amps_a4"
                      :rules="[requiredRange('amps_a4')]"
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
                      v-model="expellerForm.amps_a5"
                      :rules="[requiredRange('amps_a5')]"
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
                      v-model="expellerForm.amps_a6"
                      :rules="[requiredRange('amps_a6')]"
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
                      v-model="expellerForm.amps_a7"
                      :rules="[requiredRange('amps_a7')]"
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
                      v-model="expellerForm.amps_a8"
                      :rules="[requiredRange('amps_a8')]"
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
                  <th>B1</th>
                  <th>B2</th>
                  <th>B3</th>
                  <th>B4</th>
                  <th>B5</th>
                  <th>B6</th>
                  <th>B7</th>
                  <th>B8</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.amps_b1"
                      :rules="[requiredRange('amps_b1')]"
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
                      v-model="expellerForm.amps_b2"
                      :rules="[requiredRange('amps_b2')]"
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
                      v-model="expellerForm.amps_b3"
                      :rules="[requiredRange('amps_b3')]"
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
                      v-model="expellerForm.amps_b4"
                      :rules="[requiredRange('amps_b4')]"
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
                      v-model="expellerForm.amps_b5"
                      :rules="[requiredRange('amps_b5')]"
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
                      v-model="expellerForm.amps_b6"
                      :rules="[requiredRange('amps_b6')]"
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
                      v-model="expellerForm.amps_b7"
                      :rules="[requiredRange('amps_b7')]"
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
                      v-model="expellerForm.amps_b8"
                      :rules="[requiredRange('amps_b8')]"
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
        <!-- Expellers Running Hours-->
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Expellers Running Hours</p>
        </div>
        <div class="flex flex-center">
          <!-- for A -->
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>A1</th>
                  <th>A2</th>
                  <th>A3</th>
                  <th>A4</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <p class="text-center fa-w">Opening</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a1"
                      :rules="[required('opening A1')]"
                      @click="showTimePicker('opening_hours_a1')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a1"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a1"
                              @input="handleTimeChange('opening_hours_a1')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a2"
                      :rules="[required('opening A2')]"
                      @click="showTimePicker('opening_hours_a2')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a2"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a2"
                              @input="handleTimeChange('opening_hours_a2')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a3"
                      :rules="[required('opening A3')]"
                      @click="showTimePicker('opening_hours_a3')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a3"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a3"
                              @input="handleTimeChange('opening_hours_a3')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a4"
                      :rules="[required('opening A4')]"
                      @click="showTimePicker('opening_hours_a4')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a4"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a4"
                              @input="handleTimeChange('opening_hours_a4')"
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
                </tr>

                <!-- for closing  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Closing</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a1"
                      :rules="[required('closing A1')]"
                      @click="showTimePicker('closing_hours_a1')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a1"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a1"
                              @input="handleTimeChange('closing_hours_a1')"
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
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a2"
                      :rules="[required('closing A2')]"
                      @click="showTimePicker('closing_hours_a2')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a2"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a2"
                              @input="handleTimeChange('closing_hours_a2')"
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
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a3"
                      :rules="[required('closing A3')]"
                      @click="showTimePicker('closing_hours_a3')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a3"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a3"
                              @input="handleTimeChange('closing_hours_a3')"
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
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a4"
                      :rules="[required('closing A4')]"
                      @click="showTimePicker('closing_hours_a4')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a4"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a4"
                              @input="handleTimeChange('closing_hours_a4')"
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
                  </td>
                </tr>

                <!-- R hours -->
                <tr>
                  <td>
                    <p class="text-center fa-w">R. Hours</p>
                  </td>
                  <td>
                    <q-input
                      label="running hours"
                      readonly
                      dense
                      outlined
                      type="text"
                      v-model="expellerForm.running_hours_a1"
                    />
                  </td>
                  <td>
                    <q-input
                      dense
                      outlined
                      v-model="expellerForm.running_hours_a2"
                      readonly
                      label="running hours"
                      type="text"
                    />
                  </td>
                  <td>
                    <q-input
                      dense
                      outlined
                      v-model="expellerForm.running_hours_a3"
                      readonly
                      label="running hours"
                      type="text"
                    />
                  </td>
                  <td>
                    <q-input
                      readonly
                      label="running hours"
                      type="text"
                      dense
                      outlined
                      v-model="expellerForm.running_hours_a4"
                      @click="showTimePicker('running_hours_a4')"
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
                  <th>Sr.No</th>
                  <th>A5</th>
                  <th>A6</th>
                  <th>A7</th>
                  <th>A8</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <p class="text-center fa-w">Opening</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a5"
                      :rules="[required('opening A5')]"
                      @click="showTimePicker('opening_hours_a5')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a5"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a5"
                              @input="handleTimeChange('opening_hours_a5')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a6"
                      :rules="[required('opening A6')]"
                      @click="showTimePicker('opening_hours_a6')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a6"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a6"
                              @input="handleTimeChange('opening_hours_a6')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a7"
                      :rules="[required('opening A7')]"
                      @click="showTimePicker('opening_hours_a7')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a7"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a7"
                              @input="handleTimeChange('opening_hours_a7')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_a8"
                      :rules="[required('opening A8')]"
                      @click="showTimePicker('opening_hours_a8')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_a8"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_a8"
                              @input="handleTimeChange('opening_hours_a8')"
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
                </tr>

                <!-- for closing  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Closing</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a5"
                      :rules="[required('closing A5')]"
                      @click="showTimePicker('closing_hours_a5')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a5"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a5"
                              @input="handleTimeChange('closing_hours_a5')"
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
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a6"
                      :rules="[required('closing A6')]"
                      @click="showTimePicker('closing_hours_a6')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a6"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a6"
                              @input="handleTimeChange('closing_hours_a6')"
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
                  </td>

                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a7"
                      :rules="[required('closing A7')]"
                      @click="showTimePicker('closing_hours_a7')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a7"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a7"
                              @input="handleTimeChange('closing_hours_a7')"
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
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_a8"
                      :rules="[required('closing A8')]"
                      @click="showTimePicker('closing_hours_a8')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_a8"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_a8"
                              @input="handleTimeChange('closing_hours_a8')"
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
                      v-if="errorMessages[`error_msg8`]"
                      >{{ errorMessages[`error_msg8`] }}</span
                    >
                  </td>
                </tr>

                <!-- R hours -->
                <tr>
                  <td>
                    <p class="text-center fa-w">R. Hours</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_a5"
                      outlined
                      readonly
                      label="running hours"
                      type="text"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_a6"
                      outlined
                      :min="0"
                      readonly
                      label="running hours"
                      type="text"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_a7"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_a8"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- for B -->
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>B1</th>
                  <th>B2</th>
                  <th>B3</th>
                  <th>B4</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <p class="text-center fa-w">Opening</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b1"
                      :rules="[required('opening B1')]"
                      @click="showTimePicker('opening_hours_b1')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b1"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b1"
                              @input="handleTimeChange('opening_hours_b1')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b2"
                      :rules="[required('opening B2')]"
                      @click="showTimePicker('opening_hours_b2')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b2"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b2"
                              @input="handleTimeChange('opening_hours_b2')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b3"
                      :rules="[required('opening B3')]"
                      @click="showTimePicker('opening_hours_b3')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b3"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b3"
                              @input="handleTimeChange('opening_hours_b3')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b4"
                      :rules="[required('opening B4')]"
                      @click="showTimePicker('opening_hours_b4')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b4"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b4"
                              @input="handleTimeChange('opening_hours_b4')"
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
                </tr>

                <!-- for closing  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Closing</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b1"
                      :rules="[required('closing B1')]"
                      @click="showTimePicker('closing_hours_b1')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b1"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b1"
                              @input="handleTimeChange('closing_hours_b1')"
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
                      v-if="errorMessages[`error_msg9`]"
                      >{{ errorMessages[`error_msg9`] }}</span
                    >
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b2"
                      :rules="[required('closing B2')]"
                      @click="showTimePicker('closing_hours_b2')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b2"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b2"
                              @input="handleTimeChange('closing_hours_b2')"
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
                      v-if="errorMessages[`error_msg10`]"
                      >{{ errorMessages[`error_msg10`] }}</span
                    >
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b3"
                      :rules="[required('closing B3')]"
                      @click="showTimePicker('closing_hours_b3')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b3"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b3"
                              @input="handleTimeChange('closing_hours_b3')"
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
                      v-if="errorMessages[`error_msg11`]"
                      >{{ errorMessages[`error_msg11`] }}</span
                    >
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b4"
                      :rules="[required('closing B4')]"
                      @click="showTimePicker('closing_hours_b4')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b4"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b4"
                              @input="handleTimeChange('closing_hours_b4')"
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
                      v-if="errorMessages[`error_msg12`]"
                      >{{ errorMessages[`error_msg12`] }}</span
                    >
                  </td>
                </tr>

                <!--B_R hours -->
                <tr>
                  <td>
                    <p class="text-center fa-w">R. Hours</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b1"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b2"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b3"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b4"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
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
                  <th>Sr.No</th>
                  <th>B5</th>
                  <th>B6</th>
                  <th>B7</th>
                  <th>B8</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <p class="text-center fa-w">Opening</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b5"
                      :rules="[required('opening B5')]"
                      @click="showTimePicker('opening_hours_b5')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b5"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b5"
                              @input="handleTimeChange('opening_hours_b5')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b6"
                      :rules="[required('opening B6')]"
                      @click="showTimePicker('opening_hours_b6')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b6"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b6"
                              @input="handleTimeChange('opening_hours_b6')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b7"
                      :rules="[required('opening B7')]"
                      @click="showTimePicker('opening_hours_b7')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b7"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b7"
                              @input="handleTimeChange('opening_hours_b7')"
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
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.opening_hours_b8"
                      :rules="[required('opening B8')]"
                      @click="showTimePicker('opening_hours_b8')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="opening_hours_b8"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.opening_hours_b8"
                              @input="handleTimeChange('opening_hours_b8')"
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
                </tr>

                <!-- for closing  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Closing</p>
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b5"
                      :rules="[required('closing B5')]"
                      @click="showTimePicker('closing_hours_b5')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b5"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b5"
                              @input="handleTimeChange('closing_hours_b5')"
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
                      v-if="errorMessages[`error_msg13`]"
                      >{{ errorMessages[`error_msg13`] }}</span
                    >
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b6"
                      :rules="[required('closing B6')]"
                      @click="showTimePicker('closing_hours_b6')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b6"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b6"
                              @input="handleTimeChange('closing_hours_b6')"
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
                      v-if="errorMessages[`error_msg14`]"
                      >{{ errorMessages[`error_msg14`] }}</span
                    >
                  </td>

                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b7"
                      :rules="[required('closing B7')]"
                      @click="showTimePicker('closing_hours_b7')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b7"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b7"
                              @input="handleTimeChange('closing_hours_b7')"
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
                      v-if="errorMessages[`error_msg15`]"
                      >{{ errorMessages[`error_msg15`] }}</span
                    >
                  </td>
                  <td>
                    <q-input
                      label="time"
                      dense
                      outlined
                      v-model="expellerForm.closing_hours_b8"
                      :rules="[required('closing B8')]"
                      @click="showTimePicker('closing_hours_b8')"
                    >
                      <template v-slot:append>
                        <q-icon name="access_time" class="cursor-pointer">
                          <q-popup-proxy
                            cover
                            ref="closing_hours_b8"
                            transition-show="scale"
                            transition-hide="scale"
                          >
                            <q-time
                              v-model="expellerForm.closing_hours_b8"
                              @input="handleTimeChange('closing_hours_b8')"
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
                      v-if="errorMessages[`error_msg16`]"
                      >{{ errorMessages[`error_msg16`] }}</span
                    >
                  </td>
                </tr>

                <!--B_R hours -->
                <tr>
                  <td>
                    <p class="text-center fa-w">R. Hours</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b5"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b6"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b7"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="expellerForm.running_hours_b8"
                      readonly
                      label="running hours"
                      type="text"
                      outlined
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
            @click="ExpellerFormOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="ExpellerFormOnReset"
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

            <div class="text-h6">Manual Expeller Section Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/ExpellerSectionReport.pdf"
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
      name: "ExpellerSectionLog",
      ...validations,
      time: new Date().toLocaleTimeString(),
      options: ["Shift A", "Shift B", "Shift C"],
      date: "",
      expellerForm: {
        date_time: "",
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        amps_a1: "",
        amps_a2: "",
        amps_a3: "",
        amps_a4: "",
        amps_a5: "",
        amps_a6: "",
        amps_a7: "",
        amps_a8: "",
        amps_b1: "",
        amps_b2: "",
        amps_b3: "",
        amps_b4: "",
        amps_b5: "",
        amps_b6: "",
        amps_b7: "",
        amps_b8: "",

        opening_hours_a1: "",
        opening_hours_a2: "",
        opening_hours_a3: "",
        opening_hours_a4: "",
        opening_hours_a5: "",
        opening_hours_a6: "",
        opening_hours_a7: "",
        opening_hours_a8: "",

        closing_hours_a1: "",
        closing_hours_a2: "",
        closing_hours_a3: "",
        closing_hours_a4: "",
        closing_hours_a5: "",
        closing_hours_a6: "",
        closing_hours_a7: "",
        closing_hours_a8: "",

        running_hours_a1: "",
        running_hours_a2: "",
        running_hours_a3: "",
        running_hours_a4: "",
        running_hours_a5: "",
        running_hours_a6: "",
        running_hours_a7: "",
        running_hours_a8: "",

        // for B
        opening_hours_b1: "",
        opening_hours_b2: "",
        opening_hours_b3: "",
        opening_hours_b4: "",
        opening_hours_b5: "",
        opening_hours_b6: "",
        opening_hours_b7: "",
        opening_hours_b8: "",

        closing_hours_b1: "",
        closing_hours_b2: "",
        closing_hours_b3: "",
        closing_hours_b4: "",
        closing_hours_b5: "",
        closing_hours_b6: "",
        closing_hours_b7: "",
        closing_hours_b8: "",

        running_hours_b1: "",
        running_hours_b2: "",
        running_hours_b3: "",
        running_hours_b4: "",
        running_hours_b5: "",
        running_hours_b6: "",
        running_hours_b7: "",
        running_hours_b8: "",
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
        error_msg8: "",
        error_msg9: "",
        error_msg10: "",
        error_msg11: "",
        error_msg12: "",
        error_msg13: "",
        error_msg14: "",
        error_msg15: "",
        error_msg16: "",
      },
    };
  },

  async created() {
  this.UserInfo = this.GetUserInfo();
    this.db = await this.initDB();
 },

  mounted() {
    this.startTime();
  },

  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb",["syncExpellerSectionFormData"]),
    // Handle the time change and perform calculations as needed
    handleTimeChange(field) {
      // Depending on which field, calculate the running hours
      if (
        field.startsWith("closing_hours_a") ||
        field.startsWith("opening_hours_a")
      ) {
        // Handle A set time changes
        const index = field.replace(/[^0-9]/g, ""); // Extract the number
        this.expellerForm[`running_hours_a${index}`] =
          this.calculateTimeDifference(
            this.expellerForm[`opening_hours_a${index}`],
            this.expellerForm[`closing_hours_a${index}`],
            index
          );
      } else if (
        field.startsWith("closing_hours_b") ||
        field.startsWith("opening_hours_b")
      ) {
        // Handle B set time changes
        const index = field.replace(/[^0-9]/g, ""); // Extract the number

        let index_for_b_hours = parseInt(index) + 8;

        this.expellerForm[`running_hours_b${index}`] =
          this.calculateTimeDifference(
            this.expellerForm[`opening_hours_b${index}`],
            this.expellerForm[`closing_hours_b${index}`],
            index_for_b_hours
          );
      }
    },

    calculateTimeDifference(startingTime, stoppingTime, index) {
      const start = this.parseTime(startingTime);
      const stop = this.parseTime(stoppingTime);

      // Ensure stop time is after start time

      let diffInMinutes;
      if (stop < start) {
        this.$set(
          this.errorMessages,
          `error_msg${index}`,
          "closing time must be greater"
        );
        return;
      } else {
        // Normal case where end time is after start time
        this.$set(this.errorMessages, `error_msg${index}`, "");
        diffInMinutes =
          stop.getHours() * 60 +
          stop.getMinutes() -
          (start.getHours() * 60 + start.getMinutes());
      }

      // Convert to hours and minutes
      const hours = Math.floor(diffInMinutes / 60);
      const minutes = diffInMinutes % 60;

      // Format the output
      const formattedHours = String(hours).padStart(2, "0");
      const formattedMinutes = String(minutes).padStart(2, "0");

      let formatedResult = `${formattedHours}:${formattedMinutes}`;

      return !isNaN(hours) ? formatedResult : "";
    },

    // Helper function to parse time in "HH:mm" format
    parseTime(timeStr) {
      const [hours, minutes] = timeStr.split(":").map(Number);
      const date = new Date();
      date.setHours(hours);
      date.setMinutes(minutes);
      return date;
    },
    async syncExpellerSectionData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncExpellerSectionFormData();
    },

    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`; // Format time as HH:MM:SS
    },

    startTime() {
      this.expellerForm.date_time = this.getCurrentTime();
      setInterval(() => {
        this.expellerForm.date_time = this.getCurrentTime();
      }, 1000);
    },

    async ExpellerFormOnSubmit() {
      const user = JSON.parse(localStorage.getItem("userDetails"));
      const expellerFormDetails = { ...this.expellerForm, ...user };

      const validate = await this.$refs.SectionForm.validate();
      if (validate) {
        try {
          if (navigator.onLine === true) {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/expellerSectionLogEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(expellerFormDetails),
              }
            );

            const result = await response.json();
            if (result.IsDataUploaded == true) {
              Notify.create({
                message: "✔ Expeller Section Details Submitted",
                color: "positive",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
               this.ExpellerFormOnReset();
            } else if (result.IsDataUploaded == false) {
              Notify.create({
                message: "❌ Expeller Section Details Submission Failed",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
               this.ExpellerFormOnReset();
            }
          } else {
            this.ExpellerDataSaveToIndexedDB(expellerFormDetails);
          }
        } catch (error) {
          Notify.create({
            message: "Error while uploading",
            color: "negative",
            position: "top",
            timeout: 2000,
            actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
          });
           this.ExpellerFormOnReset();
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
    ExpellerDataSaveToIndexedDB(data){
      const expellerTransaction = this.db.transaction(
        ["expellerSectionFormData"],
        "readwrite"
      );
      const objectStore = expellerTransaction.objectStore("expellerSectionFormData");
      objectStore.add(data);

      expellerTransaction.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      expellerTransaction.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
        });
      };

      this.UFandRoLogOnReset();
    

    },

    ExpellerFormOnReset() {
      this.expellerForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        date_time: "",
        amps_a1: "",
        amps_a2: "",
        amps_a3: "",
        amps_a4: "",
        amps_a5: "",
        amps_a6: "",
        amps_a7: "",
        amps_a8: "",
        amps_b1: "",
        amps_b2: "",
        amps_b3: "",
        amps_b4: "",
        amps_b5: "",
        amps_b6: "",
        amps_b7: "",
        amps_b8: "",

        opening_hours_a1: "",
        opening_hours_a2: "",
        opening_hours_a3: "",
        opening_hours_a4: "",
        opening_hours_a5: "",
        opening_hours_a6: "",
        opening_hours_a7: "",

        closing_hours_a1: "",
        closing_hours_a2: "",
        closing_hours_a3: "",
        closing_hours_a4: "",
        closing_hours_a5: "",
        closing_hours_a6: "",
        closing_hours_a7: "",
        closing_hours_a8: "",

        running_hours_a1: "",
        running_hours_a2: "",
        running_hours_a3: "",
        running_hours_a4: "",
        running_hours_a5: "",
        running_hours_a6: "",
        running_hours_a7: "",
        running_hours_a8: "",

        // for B
        opening_hours_b1: "",
        opening_hours_b2: "",
        opening_hours_b3: "",
        opening_hours_b4: "",
        opening_hours_b5: "",
        opening_hours_b6: "",
        opening_hours_b7: "",
        opening_hours_b8: "",

        closing_hours_b1: "",
        closing_hours_b2: "",
        closing_hours_b3: "",
        closing_hours_b4: "",
        closing_hours_b5: "",
        closing_hours_b6: "",
        closing_hours_b7: "",
        closing_hours_b8: "",

        running_hours_b1: "",
        running_hours_b2: "",
        running_hours_b3: "",
        running_hours_b4: "",
        running_hours_b5: "",
        running_hours_b6: "",
        running_hours_b7: "",
        running_hours_b8: "",
      };

      this.$nextTick(() => {
        this.$refs.SectionForm.resetValidation();
      });
    },

    showTimePicker(variable) {
      this.$refs[variable].show();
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
  color: red;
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
