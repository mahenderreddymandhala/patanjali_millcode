<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Shift Report
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncShiftData()"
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
      <q-form class="SrFm" ref="shifForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span>
              <div style="width: 55%">
                <q-input
                  dense
                  outlined
                  v-model="date"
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
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].date
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].date }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].date
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].date }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Unit : </span>
              <div style="width: 55%; margin-bottom: 20px">
                <q-select
                  outlined
                  dense
                  v-model="unit"
                  :options="unit_options"
                  label="Unit"
                  :rules="[required('unit')]"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].date
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].date }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].date
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].date }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Shift : </span>
              <div style="width: 55%; margin-bottom: 20px">
                <q-input
                  outlined
                  dense
                  readonly
                  v-model="shift"
                  label="Shift"
                  :rules="[required('shift')]"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].shift
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].shift }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].shift
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].shift }}
                </div>
              </div>
            </div>
          </div>
          <div class="line-tr"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span
                class="input-text input-text-bl-frm q-ml-md"
                style="width: 198px"
                >No. of Batches Sterilized :
              </span>
              <div style="width: 38%">
                <q-input
                  dense
                  v-model="no_of_batches_sterilized"
                  type="number"
                  outlined
                  label="input"
                  :rules="[requiredRange('no of sterilized')]"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].no_of_batches_sterilized
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[0]
                      .no_of_batches_sterilized
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].no_of_batches_sterilized
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[1]
                      .no_of_batches_sterilized
                  }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span
                class="input-text input-text-bl-frm q-ml-md"
                style="width: 198px"
                >No. of Cages Processed :
              </span>
              <div style="width: 38%">
                <q-input
                  dense
                  v-model="no_of_cages_processed"
                  :rules="[requiredRange('no of cages')]"
                  type="text"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].no_of_cages_processed
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[0].no_of_cages_processed
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].no_of_cages_processed
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[1].no_of_cages_processed
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Press Running Hours</p>
        </div>
        <div
          class="shift-press-running-split-container row justify-center no-wrap"
        >
          <div class="left-container">
            <div class="input-feilds q-mt-sm">
              <span class="input-text Srinput">Press-1 : </span>
              <div style="width: 55%">
                <q-input
                  dense
                  v-model="press_running_hrs_press1"
                  :rules="[requiredRange('Press-1')]"
                  type="text"
                  outlined
                  label="HH:MM"
                  mask = "##:##"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].press_running_hrs_press1
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[0]
                      .press_running_hrs_press1
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].press_running_hrs_press1
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[1]
                      .press_running_hrs_press1
                  }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span class="input-text Srinput">Press-2 : </span>
              <div style="width: 55%">
                <q-input
                  dense
                  v-model="press_running_hrs_press2"
                  :rules="[requiredRange('Press-2')]"
                  type="text"
                  outlined
                  label="HH:MM"
                  mask = "##:##"
                />

                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].press_running_hrs_press2
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[0]
                      .press_running_hrs_press2
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].press_running_hrs_press2
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[1]
                      .press_running_hrs_press2
                  }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span class="input-text Srinput">Press-3 : </span>
              <div style="width: 55%">
                <q-input
                  dense
                  v-model="press_running_hrs_press3"
                  :rules="[requiredRange('Press-3')]"
                  type="text"
                  outlined
                  label="HH:MM"
                  mask = "##:##"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].press_running_hrs_press3
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[0]
                      .press_running_hrs_press3
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].press_running_hrs_press3
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[1]
                      .press_running_hrs_press3
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="line-tr q-mt-sm"></div>
          <div class="right-container">
            <div class="input-feilds q-mt-sm">
              <span class="input-text Srinput">Press-4 : </span>
              <div style="width: 55%">
                <q-input
                  dense
                  v-model="press_running_hrs_press4"
                  :rules="[requiredRange('Press-4')]"
                  type="text"
                  outlined
                  label="HH:MM"
                  mask ="##:##"
                />

                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].press_running_hrs_press4
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[0]
                      .press_running_hrs_press4
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].press_running_hrs_press4
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[1]
                      .press_running_hrs_press4
                  }}
                </div>
              </div>
            </div>

            <div class="input-feilds">
              <span class="input-text Srinput">Total Hours : </span>
              <div style="width: 55%">
                <q-input
                  dense
                  v-model="press_running_total_hrs"
                  outlined
                  label="HH:MM"
                  disable
                />

                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].press_running_total_hrs
                  "
                  class="text-orange"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[0].press_running_total_hrs
                  }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].press_running_total_hrs
                  "
                  class="text-blue"
                >
                  {{
                    this.todayShiftDetailsOfShiftForm[1].press_running_total_hrs
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">EFB Section Running Hours</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Shd-1</th>
                  <th>Shd-2</th>
                  <th>Shd-3</th>
                  <th>Shd-4</th>
                  <th>Total Hours</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_shd1"
                        :rules="[requiredRange('shd1')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />

                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_shd1
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_shd1 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_shd1
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_shd1 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_shd2"
                        :rules="[requiredRange('shd2')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_shd2
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_shd2 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_shd2
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_shd2 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_shd3"
                        :rules="[requiredRange('shd3')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_shd3
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_shd3 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_shd3
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_shd3 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_shd4"
                        :rules="[requiredRange('shd4')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_shd4
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_shd4 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_shd4
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_shd4 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_shd_total_hrs"
                        outlined
                        disable
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_shd_total_hrs
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].efb_shd_total_hrs
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_shd_total_hrs
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].efb_shd_total_hrs
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Prs-1</th>
                  <th>Prs-2</th>
                  <th>Prs-3</th>
                  <th>Prs-4</th>
                  <th>Total Hours</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_prs1"
                        :rules="[requiredRange('efb_prs1')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_prs1
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_prs1 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_prs1
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_prs1 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_prs2"
                        :rules="[requiredRange('efb_prs2')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_prs2
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_prs2 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_prs2
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_prs2 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_prs3"
                        :rules="[requiredRange('efb press3')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_prs3
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_prs3 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_prs3
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_prs3 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_prs4"
                        :rules="[requiredRange('efb prs4')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_prs4
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].efb_prs4 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_prs4
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].efb_prs4 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="efb_prs_total_hrs"
                        outlined
                        disable
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].efb_prs_total_hrs
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].efb_prs_total_hrs
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].efb_prs_total_hrs
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].efb_prs_total_hrs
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
          <p class="text-center q-mt-sm">Equipment Running Hours</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Decanter-1</th>
                  <th>Decanter-2</th>
                  <th>Decanter-3</th>
                  <th>Total Hours</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="decanter1"
                        :rules="[requiredRange('decanter1')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].decanter1
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].decanter1 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].decanter1
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].decanter1 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="decanter2"
                        :rules="[requiredRange('decanter2')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].decanter2
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].decanter2 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].decanter2
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].decanter2 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="decanter3"
                        :rules="[requiredRange('decanter3')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].decanter3
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].decanter3 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].decanter3
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].decanter3 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="total_hrs_decanter"
                        outlined
                        disable
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].total_hrs_decanter
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .total_hrs_decanter
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].total_hrs_decanter
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .total_hrs_decanter
                        }}
                      </div>
                    </div>
                  </td>
                  <!-- <td>
                    <q-input
                      style="width: 100px"
                      dense
                      v-model="LP"
                      :rules="[
                        requiredRange(''),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                    />
                  </td> -->
                </tr>
              </tbody>
            </table>
          </div>
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="5">Nozzle Contrifuge (CPO)</th>
                </tr>
                <tr>
                  <th>No 1</th>
                  <th>No 2</th>
                  <th>No 3</th>
                  <th>No 4</th>
                  <th>Total Hours</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="nozzle_centrifuge_1"
                        :rules="[requiredRange('nozzle centrifuge1')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].nozzle_centrifuge_1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .nozzle_centrifuge_1
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].nozzle_centrifuge_1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .nozzle_centrifuge_1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="nozzle_centrifuge_2"
                        :rules="[requiredRange('nozzle centrifuge2')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].nozzle_centrifuge_2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .nozzle_centrifuge_2
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].nozzle_centrifuge_2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .nozzle_centrifuge_2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="nozzle_centrifuge_3"
                        :rules="[requiredRange('nozzle centrifuge3')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].nozzle_centrifuge_3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .nozzle_centrifuge_3
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].nozzle_centrifuge_3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .nozzle_centrifuge_3
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="nozzle_centrifuge_4"
                        :rules="[requiredRange('nozzle centrifuge4')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].nozzle_centrifuge_4
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .nozzle_centrifuge_4
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].nozzle_centrifuge_4
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .nozzle_centrifuge_4
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="total_hrs_nozzle_centrifuge"
                        outlined
                        disable
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0]
                            .total_hrs_nozzle_centrifuge
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .total_hrs_nozzle_centrifuge
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1]
                            .total_hrs_nozzle_centrifuge
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .total_hrs_nozzle_centrifuge
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div
            class="input-feilds q-mt-md"
            style="margin-left: 47px; margin-right: 40px"
          >
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="6">Flow Meter Reading (CPO)</th>
                </tr>
                <tr>
                  <th>Opening</th>
                  <th>Closing</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpo_flow_meter_opening"
                        :rules="[requiredRange('cpo flow meter opening')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpo_flow_meter_opening
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .cpo_flow_meter_opening
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpo_flow_meter_opening
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .cpo_flow_meter_opening
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpo_flow_meter_closing"
                        :rules="[requiredRange('cpo flow meter closing')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpo_flow_meter_closing
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .cpo_flow_meter_closing
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpo_flow_meter_closing
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .cpo_flow_meter_closing
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpo_flow_meter_total_qty"
                        :rules="[requiredRange('cpo flow meter total qty')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0]
                            .cpo_flow_meter_total_qty
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .cpo_flow_meter_total_qty
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1]
                            .cpo_flow_meter_total_qty
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .cpo_flow_meter_total_qty
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
              <thead>
                <tr>
                  <th>Wel Oil</th>
                  <th>Sludge</th>
                  <th>OER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpo_flow_meter_wel_oil"
                        :rules="[requiredRange('cpo flow meter wel oil')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpo_flow_meter_wel_oil
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .cpo_flow_meter_wel_oil
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpo_flow_meter_wel_oil
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .cpo_flow_meter_wel_oil
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpo_flow_meter_sludge"
                        :rules="[requiredRange('cpo flow meter sludge')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpo_flow_meter_sludge
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .cpo_flow_meter_sludge
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpo_flow_meter_sludge
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .cpo_flow_meter_sludge
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpo_flow_meter_oer"
                        :rules="[requiredRange('cpo flow meter oer')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpo_flow_meter_oer
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .cpo_flow_meter_oer
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpo_flow_meter_oer
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].date }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="3">Kernel Section Running Hrs.</th>
                </tr>
                <tr>
                  <th>Silo-1</th>
                  <th>Silo-2</th>
                  <th>Silo-3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="kernel_hrs_silo1"
                        :rules="[requiredRange('kernel hrs silo1')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].kernel_hrs_silo1
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].kernel_hrs_silo1
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].kernel_hrs_silo1
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].kernel_hrs_silo1
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="kernel_hrs_silo2"
                        :rules="[requiredRange('kernel hrs silo2')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].kernel_hrs_silo2
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].kernel_hrs_silo2
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].kernel_hrs_silo2
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].kernel_hrs_silo2
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="kernel_hrs_silo3"
                        :rules="[requiredRange('Kernel hrs silo3')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].kernel_hrs_silo3
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].kernel_hrs_silo3
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].kernel_hrs_silo3
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].kernel_hrs_silo3
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="input-feilds q-mt-md q-mr-sm" style="width: 100%">
            <table>
              <thead>
                <tr>
                  <th colspan="9">Expellers Section Running Hrs.</th>
                </tr>
                <tr class="col-12">
                  <th class="col-sm-4 col-md-3 col-lg-2">A1</th>
                  <th>A2</th>
                  <th>A3</th>
                  <th>A4</th>
                  <th>A5</th>
                  <th>A6</th>
                  <th>A7</th>
                  <th>A8</th>
                  <th>Total hrs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a1"
                        :rules="[requiredRange('esrh a1')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a1
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a1 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a1
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a1 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a2"
                        :rules="[requiredRange('esrh a2')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a2
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a2 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a2
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a2 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a3"
                        :rules="[requiredRange('esrh a3')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a3
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a3 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a3
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a3 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a4"
                        :rules="[requiredRange('esrh a4')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a4
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a4 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a4
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a4 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a5"
                        :rules="[requiredRange('esrh a5')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a5
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a5 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a5
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a5 }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a6"
                        :rules="[requiredRange('esrh 6')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a6
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a6 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a6
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a6 }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a7"
                        :rules="[requiredRange('esrh a7')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a7
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a7 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a7
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a7 }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_a8"
                        :rules="[requiredRange('esrh a8')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_a8
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_a8 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_a8
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_a8 }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="total_esrh_a_epellers"
                        outlined
                        disable
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].total_esrh_a_epellers
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .total_esrh_a_epellers
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].total_esrh_a_epellers
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .total_esrh_a_epellers
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>

              <thead>
                <tr>
                  
                </tr>
                </thead>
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
                  <th>Total hrs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b1"
                        :rules="[requiredRange('esrh b1')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b1
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b1 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b1
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b1 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b2"
                        :rules="[requiredRange('esrh b2')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b2
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b2 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b2
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b2 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b3"
                        :rules="[requiredRange('esrh b3')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b3
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b3 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b3
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b3 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b4"
                        :rules="[requiredRange('esrh b4')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b4
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b4 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b4
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b4 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b5"
                        :rules="[requiredRange('esrh b5')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b5
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b5 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b5
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b5 }}
                      </div>
                    </div>
                  </td>

                  <!-- sixth -->

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b6"
                        :rules="[requiredRange('esrh b6')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b6
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b6 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b6
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b6 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b7"
                        :rules="[requiredRange('esrh b7')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b7
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b7 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b7
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b7 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="esrh_b8"
                        :rules="[requiredRange('esrh b8')]"
                        type="text"
                        outlined
                        label="HH:MM"
                        mask = "##:##"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].esrh_b8
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].esrh_b8 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].esrh_b8
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].esrh_b8 }}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="total_hrs_b_epellers"
                        outlined
                        disable
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].total_hrs_b_epellers
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .total_hrs_b_epellers
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].total_hrs_b_epellers
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .total_hrs_b_epellers
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th colspan="6">Flow mtr reading (CPKO)</th>
                </tr>
                <tr>
                  <th>Opening</th>
                  <th>Closing</th>
                  <th>Total Qty</th>
                  <th>OER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="cpko_opening"
                        :rules="[requiredRange('cpko opening')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpko_opening
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].cpko_opening }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpko_opening
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].cpko_opening }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="cpko_closing"
                        :rules="[requiredRange('cpko closing')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpko_closing
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].cpko_closing }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpko_closing
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].cpko_closing }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="cpko_total_qty"
                        :rules="[requiredRange('cpko total qty')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpko_total_qty
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].cpko_total_qty
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpko_total_qty
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].cpko_total_qty
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <q-input
                        dense
                        v-model="cpko_oer"
                        :rules="[requiredRange('cpko oer')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpko_oer
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].cpko_oer }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpko_oer
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].cpko_oer }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>DOC bags Filling(Tons)</th>
                  <th>DOC Stock(Tons)</th>
                  <th>Dispatches(Tons)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpko_doc_bags_filling"
                        :rules="[requiredRange('cpko doc bags filling')]"
                        type="number"
                        outlined
                        label="tons"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpko_doc_bags_filling
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0]
                            .cpko_doc_bags_filling
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpko_doc_bags_filling
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1]
                            .cpko_doc_bags_filling
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpko_doc_stock"
                        :rules="[requiredRange('cpko doc stock')]"
                        type="number"
                        outlined
                        label="tons"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpko_doc_stock
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].cpko_doc_stock
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpko_doc_stock
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].cpko_doc_stock
                        }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="cpko_dispatches"
                        :rules="[requiredRange('cpko dispatches')]"
                        type="number"
                        outlined
                        label="tons"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].cpko_dispatches
                        "
                        class="text-orange"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[0].cpko_dispatches
                        }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].cpko_dispatches
                        "
                        class="text-blue"
                      >
                        {{
                          this.todayShiftDetailsOfShiftForm[1].cpko_dispatches
                        }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>FFB Ramp</th>
                  <th>FFB Cages</th>
                  <th>Ster FFB</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="ffb_ramp"
                        :rules="[requiredRange('ffb ramp')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].ffb_ramp
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].ffb_ramp }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].ffb_ramp
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].ffb_ramp }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="ffb_cages"
                        :rules="[requiredRange('ffb cages')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />

                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].ffb_cages
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].ffb_cages }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].ffb_cages
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].ffb_cages }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 100px">
                      <q-input
                        dense
                        v-model="ster_ffb"
                        :rules="[requiredRange('ster ffb')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                      />
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].ster_ffb
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].ster_ffb }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].ster_ffb
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].ster_ffb }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
           
            </table>
          </div>
          <div style="margin-top: 10px">
            <table class="long-feilds">
   <thead>
                <tr>
                  <th>sterilizer 1</th>
                  <th>sterilizer 2</th>
                  <th>sterilizer 3</th>
                  <th>sterilizer 4</th>

                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="width: 140px">
                      <q-input
                        dense
                        outlined
                        v-model="stenlizer1"
                        :rules="[requiredRangePeak('stenlizer1')]"
                        label="Enter or Select"
                        @blur="onBlur"
                      >
                        <template v-slot:append>
                          <q-icon name="arrow_drop_down" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              transition-show="jump-down"
                              transition-hide="jump-up"
                            >
                              <q-list style="min-width: 100px">
                                <q-item
                                  v-for="opt in stenlizerOptions"
                                  :key="opt"
                                  clickable
                                  v-close-popup
                                  @click="stenlizer1 = opt"
                                >
                                  <q-item-section>{{ opt }}</q-item-section>
                                </q-item>
                              </q-list>
                            </q-popup-proxy>
                          </q-icon>
                        </template>
                      </q-input>

                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].stenlizer1
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].stenlizer1 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].stenlizer1
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].stenlizer1 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 140px">
                      <q-input
                        dense
                        outlined
                        v-model="stenlizer2"
                        :rules="[requiredRangePeak('stenlizer2')]"
                        label="Enter or Select"
                        @blur="onBlur"
                      >
                        <template v-slot:append>
                          <q-icon name="arrow_drop_down" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              transition-show="jump-down"
                              transition-hide="jump-up"
                            >
                              <q-list style="min-width: 100px">
                                <q-item
                                  v-for="opt in stenlizerOptions"
                                  :key="opt"
                                  clickable
                                  v-close-popup
                                  @click="stenlizer2 = opt"
                                >
                                  <q-item-section>{{ opt }}</q-item-section>
                                </q-item>
                              </q-list>
                            </q-popup-proxy>
                          </q-icon>
                        </template>
                      </q-input>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].stenlizer2
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].stenlizer2 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].stenlizer2
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].stenlizer2 }}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="width: 140px; position: relative">
                      <q-input
                        dense
                        outlined
                        v-model="stenlizer3"
                        :rules="[requiredRangePeak('stenlizer3')]"
                        label="Enter or Select"
                        @blur="onBlur"
                        style="width: 100%"
                      >
                        <template v-slot:append>
                          <q-icon name="arrow_drop_down" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              transition-show="jump-down"
                              transition-hide="jump-up"
                            >
                              <q-list style="min-width: 100px">
                                <q-item
                                  v-for="opt in stenlizerOptions"
                                  :key="opt"
                                  clickable
                                  v-close-popup
                                  @click="stenlizer3 = opt"
                                >
                                  <q-item-section>{{ opt }}</q-item-section>
                                </q-item>
                              </q-list>
                            </q-popup-proxy>
                          </q-icon>
                        </template>
                      </q-input>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].stenlizer3
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].stenlizer3 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].stenlizer3
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].stenlizer3 }}
                      </div>
                    </div>
                  </td>

                   <td>
                    <div style="width: 140px; position: relative">
                      <q-input
                        dense
                        outlined
                        v-model="stenlizer4"
                        :rules="[requiredRangePeak('stenlizer4')]"
                        label="Enter or Select"
                        @blur="onBlur"
                        style="width: 100%"
                      >
                        <template v-slot:append>
                          <q-icon name="arrow_drop_down" class="cursor-pointer">
                            <q-popup-proxy
                              cover
                              transition-show="jump-down"
                              transition-hide="jump-up"
                            >
                              <q-list style="min-width: 100px">
                                <q-item
                                  v-for="opt in stenlizerOptions"
                                  :key="opt"
                                  clickable
                                  v-close-popup
                                  @click="stenlizer4 = opt"
                                >
                                  <q-item-section>{{ opt }}</q-item-section>
                                </q-item>
                              </q-list>
                            </q-popup-proxy>
                          </q-icon>
                        </template>
                      </q-input>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].stenlizer4
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].stenlizer4 }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].stenlizer4
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].stenlizer4 }}
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
</table>
          </div>
        </div>

        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Pending Vehicle Details</p>
        </div>

        <div class="q-mt-md flex flex-center">
          <table class="q-table full-width bordered-table" style="max-width:60%">
            <thead>
              <tr>
                <th style="border: 2px solid black">Farmer Pending Vehicles</th>
                <th style="border: 2px solid black">CC Pending Vehicles</th>
                <th style="border: 2px solid black">Shift Unloading Qty</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border: 2px solid black">
                  <q-input
                       dense
                    v-model="pending_vehicle_type"
                        :rules="[requiredRange('Pending')]"
                        type="number"
                        outlined
                        label="Input"
                        :min="0"
                  />
                     <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].pending_vehicle_type
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].pending_vehicle_type }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].pending_vehicle_type
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].pending_vehicle_type }}
                      </div>
                </td>
                <td style="border: 2px solid black">
                  <q-input
                    dense
                    v-model="pending_vehicle_count"
                    type="number"
                    outlined
                    :min="0"
                    style="min-width: 80px"
                    :rules="[requiredRange('Pending')]"

                  />

                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].pending_vehicle_count
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].pending_vehicle_count }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].pending_vehicle_count
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].pending_vehicle_count }}
                      </div>
                </td>
                <td style="border: 2px solid black">
                  <q-input
                    dense
                    outlined
                    v-model="shift_unloading_qty"
                    :rules="[requiredRange('Pending')]"
                    type="number"
                    :min="0"
                    style="min-width: 80px"
                  />

                        <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 0 &&
                          todayShiftDetailsOfShiftForm[0].shift_unloading_qty
                        "
                        class="text-orange"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[0].shift_unloading_qty }}
                      </div>
                      <div
                        v-if="
                          todayShiftDetailsOfShiftForm.length > 1 &&
                          todayShiftDetailsOfShiftForm[1].shift_unloading_qty
                        "
                        class="text-blue"
                      >
                        {{ this.todayShiftDetailsOfShiftForm[1].shift_unloading_qty }}
                      </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- <div class="q-pa-md flex justify-end">
          <q-btn
            label="Add Details"
            color="primary"
            icon="add"
            @click="handlePendingVehicleDetails"
            class="q-mt-md"
            unelevated
            rounded
          />
        </div>

        <div v-if="pendingDetailsArray.length">
          <q-table
            style="font-family: verdana"
            :data="pendingDetailsArray"
            :columns="pending_details_array_columns"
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
                  @click="deleteVehicleDetails(props.rowIndex)"
                >
                  <q-tooltip>Delete this entry</q-tooltip>
                </q-btn>
              </q-td>
            </template>
          </q-table>
        </div> -->
        <div class="split-container q-mt-lg">
          <div class="left-container">
            <div class="input-feilds">
              <span
                class="input-text input-text-bl-frm q-ml-md"
                style="width: 198px"
                >Boiler runing Hours :
              </span>
              <div style="width: 38%">
                <q-input
                  dense
                  v-model="boiler_running_hrs"
                  :rules="[requiredRange('boiler running hrs')]"
                  type="text"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].boiler_running_hrs
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].boiler_running_hrs }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].boiler_running_hrs
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].boiler_running_hrs }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span
                class="input-text input-text-bl-frm q-ml-md"
                style="width: 198px"
                >Feed Water Cons :
              </span>
              <div style="width: 38%">
                <q-input
                  dense
                  v-model="feed_water_cans"
                  :rules="[requiredRange('Feed Water Cons')]"
                  type="text"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].feed_water_cans
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].feed_water_cans }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].feed_water_cans
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].feed_water_cans }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span
                class="input-text input-text-bl-frm q-ml-md"
                style="width: 198px"
                >Steam Cone :
              </span>
              <div style="width: 38%">
                <q-input
                  dense
                  v-model="steam_cone"
                  :rules="[requiredRange('Steam Cone')]"
                  type="text"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].steam_cone
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].steam_cone }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].steam_cone
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].steam_cone }}
                </div>
              </div>
            </div>
          </div>
          <div class="line-tr"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span
                class="input-text input-text-bl-frm q-ml-md"
                style="width: 198px"
                >Feed Water Stock :
              </span>
              <div style="width: 38%">
                <q-input
                  dense
                  v-model="feed_water_stock"
                  :rules="[requiredRange('Feed Water Stock')]"
                  type="number"
                  outlined
                  label="input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].feed_water_stock
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].feed_water_stock }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].feed_water_stock
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].feed_water_stock }}
                </div>
              </div>
            </div>
            <div class="input-feilds">
              <span
                class="input-text input-text-bl-frm q-ml-md"
                style="width: 198px"
                >T.G Running Hours :
              </span>
              <div style="width: 38%">
                <q-input
                  dense
                  v-model="tg_running_hrs"
                  :rules="[requiredRange('tg running hrs')]"
                  type="text"
                  outlined
                  label="Input"
                  :min="0"
                />
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 0 &&
                    todayShiftDetailsOfShiftForm[0].tg_running_hrs
                  "
                  class="text-orange"
                >
                  {{ this.todayShiftDetailsOfShiftForm[0].tg_running_hrs }}
                </div>
                <div
                  v-if="
                    todayShiftDetailsOfShiftForm.length > 1 &&
                    todayShiftDetailsOfShiftForm[1].tg_running_hrs
                  "
                  class="text-blue"
                >
                  {{ this.todayShiftDetailsOfShiftForm[1].tg_running_hrs }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="input-feilds q-mt-md">
          <span class="input-text" style="width: 100px">Remarks : </span>
          <div style="width: 70%; margin-left: 28px">
            <q-input
              outlined
              dense
              v-model="remarks"
              type="textarea"
              float-label="Textarea"
              :max-height="10"
              :min-rows="2"
            />
            <div
              v-if="
                todayShiftDetailsOfShiftForm.length > 0 &&
                todayShiftDetailsOfShiftForm[0].remarks
              "
              class="text-orange"
            >
              {{ this.todayShiftDetailsOfShiftForm[0].remarks }}
            </div>
            <div
              v-if="
                todayShiftDetailsOfShiftForm.length > 1 &&
                todayShiftDetailsOfShiftForm[1].remarks
              "
              class="text-blue"
            >
              {{ this.todayShiftDetailsOfShiftForm[1].remarks }}
            </div>
          </div>
        </div>
        <div class="btns">
          <q-btn
            style="margin-left: -80px"
            class="q-pa-sm"
            color="primary"
            label="Submit"
            @click="ShiftReportOnSubmit"
          />
          <q-btn
            @click="ShiftReportOnReset"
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

            <div class="text-h6">Manual Shift Report Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>

        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/shiftReport.pdf"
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
import axios from "axios";
import ApiEndPoint from "src/boot/axios";
import { mapActions } from "vuex";

export default {
  name: "ShiftReport",
  data() {
    return {
      ...validations,
      pagination: {
        rowsPerPage: 0,
        page: 1,
      },
      stenlizerOptions: ["1 peak", "2 peak", "3 peak", "holding", "completed"],
      filter: "",
      mode: "list",
      date: date.formatDate(Date.now(), "YYYY/MM/DD"),
      pendingDetailsArray: [],
      unit: "",
      shift_options: ["Shift A", "Shift B", "Shift C"],
      unit_options: ["I", "II"],
      no_of_batches_sterilized: "",
      no_of_cages_processed: "",
      press_running_hrs_press1: "",
      press_running_hrs_press2: "",
      press_running_hrs_press3: "",
      press_running_hrs_press4: "",

      efb_shd1: "",
      efb_shd2: "",
      efb_shd3: "",
      efb_shd4: "",

      efb_prs1: "",
      efb_prs2: "",
      efb_prs3: "",
      efb_prs4: "",

      decanter1: "",
      decanter2: "",
      decanter3: "",

      nozzle_centrifuge_1: "",
      nozzle_centrifuge_2: "",
      nozzle_centrifuge_3: "",
      nozzle_centrifuge_4: "",

      cpo_flow_meter_opening: "",
      cpo_flow_meter_closing: "",
      cpo_flow_meter_total_qty: "",
      cpo_flow_meter_wel_oil: "",
      cpo_flow_meter_sludge: "",
      cpo_flow_meter_oer: "",
      kernel_hrs_silo1: "",
      kernel_hrs_silo2: "",
      kernel_hrs_silo3: "",
      esrh_a1: "",
      esrh_a2: "",
      esrh_a3: "",
      esrh_a4: "",
      esrh_a5: "",
      esrh_a6: "",
      esrh_a7: "",
      esrh_a8: "",

      esrh_b1: "",
      esrh_b2: "",
      esrh_b3: "",
      esrh_b4: "",
      esrh_b5: "",
      esrh_b6: "",
      esrh_b7: "",
      esrh_b8: "",

      cpko_opening: "",
      cpko_closing: "",
      cpko_total_qty: "",
      cpko_oer: "",
      cpko_doc_bags_filling: "",
      cpko_doc_stock: "",
      cpko_dispatches: "",
      ffb_ramp: "",
      ffb_cages: "",
      ster_ffb: "",
      stenlizer1: "",
      stenlizer2: "",
      stenlizer3: "",
      stenlizer4: "",
      pending_vehicle_type: "",
      pending_vehicle_count: "",
      shift_unloading_qty: "",
      weak_total_ffb: "",
      boiler_running_hrs: "",
      feed_water_cans: "",
      steam_cone: "",
      feed_water_stock: "",
      tg_running_hrs: "",
      remarks: "",
      UserInfo: {},
      todayShiftDetailsOfShiftForm: [],
      maximizedToggle: true,
      visible: false,
      small: false,
      showMillDoc: false,

      pending_details_array_columns: [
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
          label: "Pending Vehicle Type",
          field: "pending_vehicle_type",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },

        {
          align: "center",
          label: "Pending Vehicles Count",
          field: "pending_vehicle_count",
          headerClasses: "bg-light-blue-1 text-black",
          headerStyle: {
            fontWeight: "bold",
          },
        },
        {
          align: "center",
          label: "Shift Unloading qty",
          field: "shift_unloading_qty",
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
    };
  },
  created() {
    this.UserInfo = this.GetUserInfo();
    this.initDB().then((db) => {
      this.db = db;
    });
  },
  mounted() {
    this.getTodayShiftDetailsOfShiftForm();
  },
  computed: {
    total_hrs_decanter() {
      const toMinutes = (str) => {
        if (!str) return 0;
        const match = /^(\d{1,2}):(\d{2})$/.exec(str);
        if (!match) return 0;
        const h = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        return h * 60 + m;
      };

      const totalMinutes =
        toMinutes(this.decanter1) +
        toMinutes(this.decanter2) +
        toMinutes(this.decanter3);

      const totalHours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return `${String(totalHours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },
    total_hrs_nozzle_centrifuge() {
      const toMinutes = (str) => {
        if (!str) return 0;
        const match = /^(\d{1,2}):(\d{2})$/.exec(str);
        if (!match) return 0;
        const h = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        return h * 60 + m;
      };

      const totalMinutes =
        toMinutes(this.nozzle_centrifuge_1) +
        toMinutes(this.nozzle_centrifuge_2) +
        toMinutes(this.nozzle_centrifuge_3) +
        toMinutes(this.nozzle_centrifuge_4);

      const totalHours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return `${String(totalHours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },
    total_esrh_a_epellers() {
      const toMinutes = (str) => {
        if (!str) return 0;
        const match = /^(\d{1,2}):(\d{2})$/.exec(str);
        if (!match) return 0;
        const h = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        return h * 60 + m;
      };

      const totalMinutes =
        toMinutes(this.esrh_a1) +
        toMinutes(this.esrh_a2) +
        toMinutes(this.esrh_a3) +
        toMinutes(this.esrh_a4) +
        toMinutes(this.esrh_a5)+
        toMinutes(this.esrh_a6)+
        toMinutes(this.esrh_a7)+
        toMinutes(this.esrh_a8);

      const totalHours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return `${String(totalHours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },
    total_hrs_b_epellers() {
      const toMinutes = (str) => {
        if (!str) return 0;
        const match = /^(\d{1,2}):(\d{2})$/.exec(str);
        if (!match) return 0;
        const h = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        return h * 60 + m;
      };

      const totalMinutes =
        toMinutes(this.esrh_b1) +
        toMinutes(this.esrh_b2) +
        toMinutes(this.esrh_b3) +
        toMinutes(this.esrh_b4) +
        toMinutes(this.esrh_b5)+
        toMinutes(this.esrh_b6)+
        toMinutes(this.esrh_b7)+
        toMinutes(this.esrh_b8);

      const totalHours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return `${String(totalHours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },

    efb_shd_total_hrs() {
      const toMinutes = (str) => {
        if (!str) return 0;
        const match = /^(\d{1,2}):(\d{2})$/.exec(str);
        if (!match) return 0;
        const h = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        return h * 60 + m;
      };

      const totalMinutes =
        toMinutes(this.efb_shd1) +
        toMinutes(this.efb_shd2) +
        toMinutes(this.efb_shd3) +
        toMinutes(this.efb_shd4);

      const totalHours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return `${String(totalHours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },
    efb_prs_total_hrs() {
      const toMinutes = (str) => {
        if (!str) return 0;
        const match = /^(\d{1,2}):(\d{2})$/.exec(str);
        if (!match) return 0;
        const h = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        return h * 60 + m;
      };

      const totalMinutes =
        toMinutes(this.efb_prs1) +
        toMinutes(this.efb_prs2) +
        toMinutes(this.efb_prs3) +
        toMinutes(this.efb_prs4);

      const totalHours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return `${String(totalHours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },

    press_running_total_hrs() {
      const toMinutes = (str) => {
        if (!str) return 0;
        const match = /^(\d{1,2}):(\d{2})$/.exec(str);
        if (!match) return 0;
        const h = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        return h * 60 + m;
      };

      const totalMinutes =
        toMinutes(this.press_running_hrs_press1) +
        toMinutes(this.press_running_hrs_press2) +
        toMinutes(this.press_running_hrs_press3) +
        toMinutes(this.press_running_hrs_press4);

      const totalHours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return `${String(totalHours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },
    shift: {
      get() {
        return this.shift_options[this.todayShiftDetailsOfShiftForm.length];
      },
      set(value) {},
    },
  },

  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncShiftFormData"]),
    ...mapActions("indexedDb", ["clearShiftFormIndexedDB"]),

    requiredRangePeak(fieldName) {
      return (val) => {
        const validOptions = [
          "1 peak",
          "2 peak",
          "3 peak",
          "holding",
          "completed",
        ];
        const numericVal = parseFloat(val);

        if (!val) return "Value required";
        if (validOptions.includes(val)) return true;
        if (!isNaN(numericVal) && isFinite(numericVal)) return true;

        return "Must be a number or a valid status";
      };
    },
    onBlur() {
      // Optional: auto-trim or format on blur
    },

    // 💡 This commits the custom (e.g. numeric) value to the model
    onNewValue(field, val) {
      // Directly assign the value to the correct model field
      if (!isNaN(val)) {
        this[field] = parseFloat(val); // store as number
      } else {
        this[field] = val; // store as status string
      }
    },

    handlePendingVehicleDetails() {
      // Validate required fields
      if (
        !this.pending_vehicle_type ||
        !this.pending_vehicle_count ||
        !this.shift_unloading_qty
      ) {
        this.$q.notify({
          type: "negative",
          message: "Please fill all pending vehicle details before adding.",
        });
        return;
      }

      // Calculate the next index
      const nextIndex =
        this.pendingDetailsArray.length > 0
          ? Math.max(
              ...this.pendingDetailsArray.map((item) => item.index || 0)
            ) + 1
          : 1;

      // Create new detail object
      const pendingVehicleDetails = {
        index: nextIndex,
        pending_vehicle_type: this.pending_vehicle_type,
        pending_vehicle_count: this.pending_vehicle_count,
        shift_unloading_qty: this.shift_unloading_qty,
      };

      // Add to array
      this.pendingDetailsArray.push(pendingVehicleDetails);

      // Reset the form fields
      this.pending_vehicle_type = "";
      this.pending_vehicle_count = "";
      this.shift_unloading_qty = "";

      // Success notification
      this.$q.notify({
        type: "positive",
        message: "Pending vehicle details added successfully.",
      });

      // Optional: Debug log
      console.log("Added pending vehicle detail:", pendingVehicleDetails);
    },

    deleteVehicleDetails(index) {
      this.$q
        .dialog({
          title: "Confirm Delete",
          message: "Are you sure you want to delete this breakdown detail?",
          cancel: true,
          persistent: true,
        })
        .onOk(() => {
          this.pendingDetailsArray.splice(index, 1);
          this.$q.notify({
            type: "positive",
            message: "Breakdown detail deleted successfully",
          });
        });
    },

    // timeFormatRule(fieldName) {
    //   return (val) => {
    //     const regex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    //     if (!val) return `${fieldName} is required`;
    //     if (!regex.test(val)) return `${fieldName} must be in HH:mm format`;
    //     return true;
    //   };
    // },

    showDocument() {
      this.visible = true;
      this.small = true;
      setTimeout(() => {
        this.showMillDoc = true;
        this.visible = false;
      }, 1000);
    },
    async getTodayShiftDetailsOfShiftForm() {
      let user = JSON.parse(localStorage.getItem("userDetails"));

      const response = await fetch(
        `http://localhost/pflipalmpg/web-services/MillOperations//shiftLogReportDataForTheDay.php?date=${this.date}&plant_code=${user.plant_code}&state_code=${user.state_code}`,
        {
          method: "POST",
        }
      );

      const responsedDataArray = await response.json();
      this.todayShiftDetailsOfShiftForm = responsedDataArray;
    },

    async ShiftReportOnSubmit() {
      const ShiftReportLogDetails = {
        date: this.date,
        unit: this.unit,
        shift: this.shift,
        no_of_batches_sterilized: this.no_of_batches_sterilized,
        no_of_cages_processed: this.no_of_cages_processed,
        press_running_hrs_press1: this.press_running_hrs_press1,
        press_running_hrs_press2: this.press_running_hrs_press2,
        press_running_hrs_press3: this.press_running_hrs_press3,
        press_running_hrs_press4: this.press_running_hrs_press4,
        press_running_total_hrs: this.press_running_total_hrs,
        // pendingVehicleDetailsArray: this.pendingDetailsArray,
        efb_shd1: this.efb_shd1,
        efb_shd2: this.efb_shd2,
        efb_shd3: this.efb_shd3,
        efb_shd4: this.efb_shd4,
        efb_shd_total_hrs: this.efb_shd_total_hrs,
        efb_prs1: this.efb_prs1,
        efb_prs2: this.efb_prs2,
        efb_prs3: this.efb_prs3,
        efb_prs4: this.efb_prs4,
        efb_prs_total_hrs: this.efb_prs_total_hrs,
        decanter1: this.decanter1,
        decanter2: this.decanter2,
        decanter3: this.decanter3,
        total_hrs_decanter: this.total_hrs_decanter,
        nozzle_centrifuge_1: this.nozzle_centrifuge_1,
        nozzle_centrifuge_2: this.nozzle_centrifuge_2,
        nozzle_centrifuge_3: this.nozzle_centrifuge_3,
        nozzle_centrifuge_4: this.nozzle_centrifuge_4,
        total_hrs_nozzle_centrifuge: this.total_hrs_nozzle_centrifuge,
        cpo_flow_meter_opening: this.cpo_flow_meter_opening,
        cpo_flow_meter_closing: this.cpo_flow_meter_closing,
        cpo_flow_meter_total_qty: this.cpo_flow_meter_total_qty,
        cpo_flow_meter_wel_oil: this.cpo_flow_meter_wel_oil,
        cpo_flow_meter_sludge: this.cpo_flow_meter_sludge,
        cpo_flow_meter_oer: this.cpo_flow_meter_oer,
        kernel_hrs_silo1: this.kernel_hrs_silo1,
        kernel_hrs_silo2: this.kernel_hrs_silo2,
        kernel_hrs_silo3: this.kernel_hrs_silo3,
        esrh_a1: this.esrh_a1,
        esrh_a2: this.esrh_a2,
        esrh_a3: this.esrh_a3,
        esrh_a4: this.esrh_a4,
        esrh_a5: this.esrh_a5,
        esrh_a6: this.esrh_a6,
        esrh_a7: this.esrh_a7,
        esrh_a8: this.esrh_a8,
        total_esrh_a_epellers: this.total_esrh_a_epellers,
        esrh_b1: this.esrh_b1,
        esrh_b2: this.esrh_b2,
        esrh_b3: this.esrh_b3,
        esrh_b4: this.esrh_b4,
        esrh_b5: this.esrh_b5,
        esrh_b6: this.esrh_b6,
        esrh_b7: this.esrh_b7,
        esrh_b8: this.esrh_b8,
         pending_vehicle_type:this.pending_vehicle_type,
        pending_vehicle_count:this.pending_vehicle_count,
         shift_unloading_qty:this.shift_unloading_qty,
        total_hrs_b_epellers: this.total_hrs_b_epellers,
        cpko_opening: this.cpko_opening,
        cpko_closing: this.cpko_closing,
        cpko_total_qty: this.cpko_total_qty,
        cpko_oer: this.cpko_oer,
        cpko_doc_bags_filling: this.cpko_doc_bags_filling,
        cpko_doc_stock: this.cpko_doc_stock,
        cpko_dispatches: this.cpko_dispatches,
        ffb_ramp: this.ffb_ramp,
        ffb_cages: this.ffb_cages,
        ster_ffb: this.ster_ffb,
        stenlizer1: this.stenlizer1,
        stenlizer2: this.stenlizer2,
        stenlizer3: this.stenlizer3,
        stenlizer4: this.stenlizer4,
        // pending_vehicle_type: this.pending_vehicle_type,
        // shift_unloading_qty: this.shift_unloading_qty,
        weak_total_ffb: this.weak_total_ffb,
        boiler_running_hrs: this.boiler_running_hrs,
        feed_water_cans: this.feed_water_cans,
        steam_cone: this.steam_cone,
        feed_water_stock: this.feed_water_stock,
        tg_running_hrs: this.tg_running_hrs,
        remarks: this.remarks,
      };

      const user = JSON.parse(localStorage.getItem("userDetails"));
      const TotalShiftReportLogDetails = {
        ...ShiftReportLogDetails,
        ...user,
      };

      const validate = await this.$refs.shifForm.validate();
      // if (validate) {
      //   if (
      //     this.pending_vehicle_type !== "" &&
      //     this.pending_vehicle_count !== "" &&
      //     this.shift_unloading_qty !== "" &&
      //     this.pendingDetailsArray.length === 0
      //   ) {
      //     Notify.create({
      //       message:
      //         "You have unsaved  details! Click 'Add Details' before submitting.",
      //       color: "negative",
      //       position: "top",
      //       timeout: 2000,
      //       actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      //     });
      //     return; // Prevent submission
      //   }
      // }

      if (validate) {
        try {
          if (navigator.onLine === true) {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/shiftLogEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(TotalShiftReportLogDetails),
              }
            );

            const result = await response.json();
            if (result.IsDataUploaded == true) {
              Notify.create({
                message: "✔ Shift Details Submitted",
                color: "positive", // optional: 'positive', 'negative', 'warning', 'info'
                position: "top", // optional: 'top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left', 'center'
                timeout: 2000, // optional: milliseconds, set to 0 to disable auto-close
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ], // optional: actions to display in the notification
              });
              this.ShiftReportOnReset();
            } else if (result.IsDataUploaded == false) {
              Notify.create({
                message: "❌ Shift Details Submission Failed",
                color: "negative", // optional: 'positive', 'negative', 'warning', 'info'
                position: "top", // optional: 'top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left', 'center'
                timeout: 2000, // optional: milliseconds, set to 0 to disable auto-close
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ], // optional: actions to display in the notification
              });
              this.ShiftReportOnReset();
              await this.getTodayShiftDetailsOfShiftForm();
            }
          } else {
            this.shiftDataSaveToIndexedDB(TotalShiftReportLogDetails);
          }
        } catch (error) {
          Notify.create({
            message: "Error while uploading",
            color: "negative", // optional: 'positive', 'negative', 'warning', 'info'
            position: "top", // optional: 'top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left', 'center'
            timeout: 2000, // optional: milliseconds, set to 0 to disable auto-close
            actions: [{ label: "Dismiss", color: "white", handler: () => {} }], // optional: actions to display in the notification
          });
          this.ShiftReportOnReset();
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
    ShiftReportOnReset() {
      this.pendingDetailsArray = [];
      this.unit = "";
      this.shift = "";
      this.no_of_batches_sterilized = "";
      this.no_of_cages_processed = "";
      this.press_running_hrs_press1 = "";
      this.press_running_hrs_press2 = "";
      this.press_running_hrs_press3 = "";
      this.press_running_hrs_press4 = "";
      // this.press_running_total_hrs = "";
      this.efb_shd1 = "";
      this.efb_shd2 = "";
      this.efb_shd3 = "";
      this.efb_shd4 = "";
      // this.efb_shd_total_hrs = "";
      this.efb_prs1 = "";
      this.efb_prs2 = "";
      this.efb_prs3 = "";
      this.efb_prs4 = "";
      // this.efb_prs_total_hrs = "";
      this.decanter1 = "";
      this.decanter2 = "";
      this.decanter3 = "";
      // this.total_hrs_decanter = "";
      this.nozzle_centrifuge_1 = "";
      this.nozzle_centrifuge_2 = "";
      this.nozzle_centrifuge_3 = "";
      this.nozzle_centrifuge_4 = "";
      // this.total_hrs_nozzle_centrifuge = "";
      this.cpo_flow_meter_opening = "";
      this.cpo_flow_meter_closing = "";
      this.cpo_flow_meter_total_qty = "";
      this.cpo_flow_meter_wel_oil = "";
      this.cpo_flow_meter_sludge = "";
      this.cpo_flow_meter_oer = "";
      this.kernel_hrs_silo1 = "";
      this.kernel_hrs_silo2 = "";
      this.kernel_hrs_silo3 = "";
      this.esrh_a1 = "";
      this.esrh_a2 = "";
      this.esrh_a3 = "";
      this.esrh_a4 = "";
      this.esrh_a5 = "";
      this.esrh_a6 = "";
        this.esrh_a7 = "";
      this.esrh_a8 = "";
      // this.total_esrh_a_epellers = "";
      this.esrh_b1 = "";
      this.esrh_b2 = "";
      this.esrh_b3 = "";
      this.esrh_b4 = "";
      this.esrh_b5 = "";
      this.esrh_b6 = "";
        this.esrh_b7 = "";
      this.esrh_b8 = "";
      // this.total_hrs_b_epellers = "";
      this.cpko_opening = "";
      this.cpko_closing = "";
      this.cpko_total_qty = "";
      this.cpko_oer = "";
      this.cpko_doc_bags_filling = "";
      this.cpko_doc_stock = "";
      this.cpko_dispatches = "";
      this.ffb_ramp = "";
      this.ffb_cages = "";
      this.ster_ffb = "";
      this.stenlizer1 = "";
      this.stenlizer2 = "";
      this.stenlizer3 = "";
      this.stenlizer4 = "";
      this.pending_vehicle_type = "";
      this.pending_vehicle_count = "";
      this.shift_unloading_qty = "";
      this.weak_total_ffb = "";
      this.boiler_running_hrs = "";
      this.feed_water_cans = "";
      this.steam_cone = "";
      this.feed_water_stock = "";
      this.tg_running_hrs = "";
      this.remarks = "";

      this.$nextTick(() => {
        this.$refs.shifForm.resetValidation();
      });
    },

    // sync process methods

    shiftDataSaveToIndexedDB(data) {
      const transactionShift = this.db.transaction(
        ["shiftFormData"],
        "readwrite"
      );
      const objectStore = transactionShift.objectStore("shiftFormData");
      objectStore.add(data);

      transactionShift.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionShift.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.ShiftReportOnReset();
    },

    async syncShiftData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncShiftFormData();
    },
  },
};
</script>
<style scoped>
.bordered-table {
  border-collapse: collapse;
}

.bordered-table th,
.bordered-table td {
  border: 1px solid #ccc;
  padding: 8px;
  vertical-align: middle;
  text-align: center;
  font-weight: bold;
}
</style>
