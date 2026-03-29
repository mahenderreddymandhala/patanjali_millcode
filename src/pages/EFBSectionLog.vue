<template>
  <q-page style="min-height:90%">
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        EFB section Log Sheet
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncEfbSectionData()"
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
    <q-form class="BlFrm" ref="EFBForm">
      <div class="split-container">
        <div class="left-container">
          <div class="input-feilds">
            <span class="input-text input-text-bl-frm">Date : </span
            ><q-input
              style="width: 55%"
              dense
              outlined
              v-model="efbSectionForm.date"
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

          <div class="input-feilds">
            <span class="input-text input-text-bl-frm">Shift : </span
            ><q-select
              style="width: 55%"
              dense
              outlined
              :options="options"
              label="shift"
              v-model="efbSectionForm.shift"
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
              v-model="efbSectionForm.date_time"
              label="Time"
              :rules="[required('Time')]"
            >
            </q-input>
          </div>
        </div>
      </div>

      <!-- Shift A  -->
      <div class="subtitle" v-if="efbSectionForm.shift !==''" style="margin-top: 20px">
        <p class="text-center q-mt-sm">{{ efbSectionForm.shift }}</p>
      </div>
      <div class="flex flex-center">
        <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
          <table class="long-feilds">
            <thead>
              <tr>
                <th></th>
                <th>Shredder No.1</th>
                <th>EFB press No.1</th>
                <th>Shredder No.2</th>
                <th>EFB press No.2</th>
                <th>Shredder No.3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="text-center q-mt-sm">Reading</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.shift_reading_shredder_one"
                    :rules="[requiredRange('shift_reading_shredder_one')]"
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
                    v-model="efbSectionForm.shift_reading_efbpress_one"
                    :rules="[requiredRange('shift_reading_efbpress_one')]"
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
                    v-model="efbSectionForm.shift_reading_shredder_two"
                    :rules="[requiredRange('shift_reading_shredder_two')]"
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
                    v-model="efbSectionForm.shift_reading_efbpress_two"
                    :rules="[requiredRange('shift_reading_efbpress_two')]"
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
                    v-model="efbSectionForm.shift_reading_shredder_three"
                    :rules="[requiredRange('shift_reading_shredder_three')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Running HRS</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.shift_running_hrs_shredder_one"
                    :rules="[requiredRange('shift_running_hrs_shredder_one')]"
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
                    v-model="efbSectionForm.shift_running_hrs_efbpress_one"
                    :rules="[requiredRange('shift_running_hrs_efbpress_one')]"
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
                    v-model="efbSectionForm.shift_running_hrs_shredder_two"
                    :rules="[requiredRange('shift_running_hrs_shredder_two')]"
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
                    v-model="efbSectionForm.shift_running_hrs_efbpress_two"
                    :rules="[requiredRange('shift_running_hrs_efbpress_two')]"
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
                    v-model="efbSectionForm.shift_running_hrs_shredder_three"
                    :rules="[
                      requiredRange('shift_running_hrs_shredder_three'),
                    ]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Load (AMPS)</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.shift_load_amps_shredder_one"
                    :rules="[requiredRange('shift_load_amps_shredder_one')]"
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
                    v-model="efbSectionForm.shift_load_amps_efbpress_one"
                    :rules="[requiredRange('shift_load_amps_efbpress_one')]"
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
                    v-model="efbSectionForm.shift_load_amps_shredder_two"
                    :rules="[requiredRange('shift_load_amps_shredder_two')]"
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
                    v-model="efbSectionForm.shift_load_amps_efbpress_two"
                    :rules="[requiredRange('shift_load_amps_efbpress_two')]"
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
                    v-model="efbSectionForm.shift_load_amps_shredder_three"
                    :rules="[requiredRange('shift_load_amps_shredder_three')]"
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
                <th></th>
                <th>EFB press No.3</th>
                <th>Shredder No.4</th>
                <th>EFB press No.4</th>
                <th>Shredder No.5</th>
                <th>EFB press No.5</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="text-center q-mt-sm">Reading</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.shift_reading_efbpress_three"
                    :rules="[requiredRange('shift_reading_efbpress_three')]"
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
                    v-model="efbSectionForm.shift_reading_shredder_four"
                    :rules="[requiredRange('shift_reading_shredder_four')]"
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
                    v-model="efbSectionForm.shift_reading_efbpress_four"
                    :rules="[requiredRange('shift_reading_efbpress_four')]"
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
                    v-model="efbSectionForm.shift_reading_shredder_five"
                    :rules="[requiredRange('shift_reading_shredder_five')]"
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
                    v-model="efbSectionForm.shift_reading_efbpress_five"
                    :rules="[requiredRange('shift_reading_efbpress_five')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Running HRS</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.shift_running_hrs_efbpress_three"
                    :rules="[
                      requiredRange('shift_running_hrs_efbpress_three'),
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
                    v-model="efbSectionForm.shift_running_hrs_shredder_four"
                    :rules="[
                      requiredRange('shift_running_hrs_shredder_four'),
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
                    v-model="efbSectionForm.shift_running_hrs_efbpress_four"
                    :rules="[
                      requiredRange('shift_running_hrs_efbpress_four'),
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
                    v-model="efbSectionForm.shift_running_hrs_shredder_five"
                    :rules="[
                      requiredRange('shift_running_hrs_shredder_five'),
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
                    v-model="efbSectionForm.shift_running_hrs_efbpress_five"
                    :rules="[
                      requiredRange('shift_running_hrs_efbpress_five'),
                    ]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Load (AMPS)</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.shift_load_amps_efbpress_three"
                    :rules="[requiredRange('shift_load_amps_efbpress_three')]"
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
                    v-model="efbSectionForm.shift_load_amps_shredder_four"
                    :rules="[requiredRange('shift_load_amps_shredder_four')]"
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
                    v-model="efbSectionForm.shift_load_amps_efbpress_four"
                    :rules="[requiredRange('shift_load_amps_efbpress_four')]"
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
                    v-model="efbSectionForm.shift_load_amps_shredder_five"
                    :rules="[requiredRange('shift_load_amps_shredder_five')]"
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
                    v-model="efbSectionForm.shift_load_amps_efbpress_five"
                    :rules="[requiredRange('shift_load_amps_efbpress_five')]"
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

      <!-- Shift B  -->
      <!-- <div class="subtitle" style="margin-top: 20px">
        <p class="text-center q-mt-sm">B-Shift</p>
      </div>
      <div class="flex flex-center">
        <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
          <table class="long-feilds">
            <thead>
              <tr>
                <th></th>
                <th>Shredder No.1</th>
                <th>EFB press No.1</th>
                <th>Shredder No.2</th>
                <th>EFB press No.2</th>
                <th>Shredder No.3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="text-center q-mt-sm">Reading</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.b_shift_reading_shredder_one"
                    :rules="[requiredRange('b_shift_reading_shredder_one')]"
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
                    v-model="efbSectionForm.b_shift_reading_efbpress_one"
                    :rules="[requiredRange('b_shift_reading_efbpress_one')]"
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
                    v-model="efbSectionForm.b_shift_reading_shredder_two"
                    :rules="[requiredRange('b_shift_reading_shredder_two')]"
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
                    v-model="efbSectionForm.b_shift_reading_efbpress_two"
                    :rules="[requiredRange('b_shift_reading_efbpress_two')]"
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
                    v-model="efbSectionForm.b_shift_reading_shredder_three"
                    :rules="[requiredRange('b_shift_reading_shredder_three')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Running HRS</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.b_shift_running_hrs_shredder_one"
                    :rules="[requiredRange('b_shift_running_hrs_shredder_one')]"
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
                    v-model="efbSectionForm.b_shift_running_hrs_efbpress_one"
                    :rules="[requiredRange('b_shift_running_hrs_efbpress_one')]"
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
                    v-model="efbSectionForm.b_shift_running_hrs_shredder_two"
                    :rules="[requiredRange('b_shift_running_hrs_shredder_two')]"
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
                    v-model="efbSectionForm.b_shift_running_hrs_efbpress_two"
                    :rules="[requiredRange('b_shift_running_hrs_efbpress_two')]"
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
                    v-model="efbSectionForm.b_shift_running_hrs_shredder_three"
                    :rules="[
                      requiredRange('b_shift_running_hrs_shredder_three'),
                    ]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>

              <tr>
                <td><p class="text-center q-mt-sm">Load (AMPS)</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.b_shift_load_amps_shredder_one"
                    :rules="[requiredRange('b_shift_load_amps_shredder_one')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_efbpress_one"
                    :rules="[requiredRange('b_shift_load_amps_efbpress_one')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_shredder_two"
                    :rules="[requiredRange('b_shift_load_amps_shredder_two')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_efbpress_two"
                    :rules="[requiredRange('b_shift_load_amps_efbpress_two')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_shredder_three"
                    :rules="[requiredRange('b_shift_load_amps_shredder_three')]"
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
                <th></th>
                <th>EFB press No.3</th>
                <th>Shredder No.4</th>
                <th>EFB press No.4</th>
                <th>Shredder No.5</th>
                <th>EFB press No.5</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="text-center q-mt-sm">Reading</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.b_shift_reading_efbpress_three"
                    :rules="[requiredRange('b_shift_reading_efbpress_three')]"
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
                    v-model="efbSectionForm.b_shift_reading_shredder_four"
                    :rules="[requiredRange('b_shift_reading_shredder_four')]"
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
                    v-model="efbSectionForm.b_shift_reading_efbpress_four"
                    :rules="[requiredRange('b_shift_reading_efbpress_four')]"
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
                    v-model="efbSectionForm.b_shift_reading_shredder_five"
                    :rules="[requiredRange('b_shift_reading_shredder_five')]"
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
                    v-model="efbSectionForm.b_shift_reading_efbpress_five"
                    :rules="[requiredRange('b_shift_reading_efbpress_five')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Running HRS</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.b_shift_running_hrs_efbpress_three"
                    :rules="[
                      requiredRange('b_shift_running_hrs_efbpress_three'),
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
                    v-model="efbSectionForm.b_shift_running_hrs_shredder_four"
                    :rules="[
                      requiredRange('b_shift_running_hrs_shredder_four'),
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
                    v-model="efbSectionForm.b_shift_running_hrs_efbpress_four"
                    :rules="[
                      requiredRange('b_shift_running_hrs_efbpress_four'),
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
                    v-model="efbSectionForm.b_shift_running_hrs_shredder_five"
                    :rules="[
                      requiredRange('b_shift_running_hrs_shredder_five'),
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
                    v-model="efbSectionForm.b_shift_running_hrs_efbpress_five"
                    :rules="[
                      requiredRange('b_shift_running_hrs_efbpress_five'),
                    ]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              
              <tr>
                <td><p class="text-center q-mt-sm">Load (AMPS)</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.b_shift_load_amps_efbpress_three"
                    :rules="[requiredRange('b_shift_load_amps_efbpress_three')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_shredder_four"
                    :rules="[requiredRange('b_shift_load_amps_shredder_four')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_efbpress_four"
                    :rules="[requiredRange('b_shift_load_amps_efbpress_four')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_shredder_five"
                    :rules="[requiredRange('b_shift_load_amps_shredder_five')]"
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
                    v-model="efbSectionForm.b_shift_load_amps_efbpress_five"
                    :rules="[requiredRange('b_shift_load_amps_efbpress_five')]"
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

      <!-- Shift C  -->
      <!-- <div class="subtitle" style="margin-top: 20px"        <p class="text-center q-mt-sm">C-Shift</p>
      </div>
      <div class="flex flex-center">
        <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
          <table class="long-feilds">
            <thead>
              <tr>
                <th></th>
                <th>Shredder No.1</th>
                <th>EFB press No.1</th>
                <th>Shredder No.2</th>
                <th>EFB press No.2</th>
                <th>Shredder No.3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="text-center q-mt-sm">Reading</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.c_shift_reading_shredder_one"
                    :rules="[requiredRange('c_shift_reading_shredder_one')]"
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
                    v-model="efbSectionForm.c_shift_reading_efbpress_one"
                    :rules="[requiredRange('c_shift_reading_efbpress_one')]"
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
                    v-model="efbSectionForm.c_shift_reading_shredder_two"
                    :rules="[requiredRange('c_shift_reading_shredder_two')]"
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
                    v-model="efbSectionForm.c_shift_reading_efbpress_two"
                    :rules="[requiredRange('c_shift_reading_efbpress_two')]"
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
                    v-model="efbSectionForm.c_shift_reading_shredder_three"
                    :rules="[requiredRange('c_shift_reading_shredder_three')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Running HRS</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.c_shift_running_hrs_shredder_one"
                    :rules="[requiredRange('c_shift_running_hrs_shredder_one')]"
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
                    v-model="efbSectionForm.c_shift_running_hrs_efbpress_one"
                    :rules="[requiredRange('c_shift_running_hrs_efbpress_one')]"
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
                    v-model="efbSectionForm.c_shift_running_hrs_shredder_two"
                    :rules="[requiredRange('c_shift_running_hrs_shredder_two')]"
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
                    v-model="efbSectionForm.c_shift_running_hrs_efbpress_two"
                    :rules="[requiredRange('c_shift_running_hrs_efbpress_two')]"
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
                    v-model="efbSectionForm.c_shift_running_hrs_shredder_three"
                    :rules="[
                      requiredRange('c_shift_running_hrs_shredder_three'),
                    ]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Load (AMPS)</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.c_shift_load_amps_shredder_one"
                    :rules="[requiredRange('c_shift_load_amps_shredder_one')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_efbpress_one"
                    :rules="[requiredRange('c_shift_load_amps_efbpress_one')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_shredder_two"
                    :rules="[requiredRange('c_shift_load_amps_shredder_two')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_efbpress_two"
                    :rules="[requiredRange('c_shift_load_amps_efbpress_two')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_shredder_three"
                    :rules="[requiredRange('c_shift_load_amps_shredder_three')]"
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
                <th></th>
                <th>EFB press No.3</th>
                <th>Shredder No.4</th>
                <th>EFB press No.4</th>
                <th>Shredder No.5</th>
                <th>EFB press No.5</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="text-center q-mt-sm">Reading</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.c_shift_reading_efbpress_three"
                    :rules="[requiredRange('c_shift_reading_efbpress_three')]"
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
                    v-model="efbSectionForm.c_shift_reading_shredder_four"
                    :rules="[requiredRange('c_shift_reading_shredder_four')]"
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
                    v-model="efbSectionForm.c_shift_reading_efbpress_four"
                    :rules="[requiredRange('c_shift_reading_efbpress_four')]"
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
                    v-model="efbSectionForm.c_shift_reading_shredder_five"
                    :rules="[requiredRange('c_shift_reading_shredder_five')]"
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
                    v-model="efbSectionForm.c_shift_reading_efbpress_five"
                    :rules="[requiredRange('c_shift_reading_efbpress_five')]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Running HRS</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.c_shift_running_hrs_efbpress_three"
                    :rules="[
                      requiredRange('c_shift_running_hrs_efbpress_three'),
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
                    v-model="efbSectionForm.c_shift_running_hrs_shredder_four"
                    :rules="[
                      requiredRange('c_shift_running_hrs_shredder_four'),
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
                    v-model="efbSectionForm.c_shift_running_hrs_efbpress_four"
                    :rules="[
                      requiredRange('c_shift_running_hrs_efbpress_four'),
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
                    v-model="efbSectionForm.c_shift_running_hrs_shredder_five"
                    :rules="[
                      requiredRange('shift_running_hrs_shredder_five'),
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
                    v-model="efbSectionForm.c_shift_running_hrs_efbpress_five"
                    :rules="[
                      requiredRange('c_shift_running_hrs_efbpress_five'),
                    ]"
                    type="number"
                    outlined
                    label="Input"
                    :min="0"
                  />
                </td>
              </tr>
              <tr>
                <td><p class="text-center q-mt-sm">Load (AMPS)</p></td>
                <td>
                  <q-input
                    style=""
                    dense
                    v-model="efbSectionForm.c_shift_load_amps_efbpress_three"
                    :rules="[requiredRange('c_shift_load_amps_efbpress_three')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_shredder_four"
                    :rules="[requiredRange('c_shift_load_amps_shredder_four')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_efbpress_four"
                    :rules="[requiredRange('c_shift_load_amps_efbpress_four')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_shredder_five"
                    :rules="[requiredRange('c_shift_load_amps_shredder_five')]"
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
                    v-model="efbSectionForm.c_shift_load_amps_efbpress_five"
                    :rules="[requiredRange('c_shift_load_amps_efbpress_five')]"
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
      <div class="btns">
        <q-btn
          @click="EFBsectionFormOnSubmit"
          class="q-pa-sm"
          color="primary"
          label="Submit"
        />
        <q-btn
          @click="EFBsectionFormOnReset"
          class="q-pa-xsm"
          style="margin-left: 10px"
          color="secondary"
          label="Reset"
        />
      </div>
    </q-form>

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
                        Manual EFB Section Log Sheet 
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
                        src="/milloperations/millOperationDocuments/EFBSectionLogSheet.pdf"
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
import validations from "src/helpers/validations";
import { mapActions } from "vuex";

export default {
  name: "EFBsectionLog",

  data() {
    return {
      ...validations,
      options: ["Shift A", "Shift B", "Shift C"],
      date: new Date().toLocaleTimeString(),
      efbSectionForm: {
        date_time: "",
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        shift: "",
        shift_reading_shredder_one: "",
        shift_reading_shredder_two: "",
        shift_reading_shredder_three: "",
        shift_reading_shredder_four: "",
        shift_reading_shredder_five: "",
        shift_reading_efbpress_one: "",
        shift_reading_efbpress_two: "",
        shift_reading_efbpress_three: "",
        shift_reading_efbpress_four: "",
        shift_reading_efbpress_five: "",

        shift_running_hrs_shredder_one: "",
        shift_running_hrs_shredder_two: "",
        shift_running_hrs_shredder_three: "",
        shift_running_hrs_shredder_four: "",
        shift_running_hrs_shredder_five: "",
        shift_running_hrs_efbpress_one: "",
        shift_running_hrs_efbpress_two: "",
        shift_running_hrs_efbpress_three: "",
        shift_running_hrs_efbpress_four: "",
        shift_running_hrs_efbpress_five: "",

        shift_load_amps_shredder_one: "",
        shift_load_amps_shredder_two: "",
        shift_load_amps_shredder_three: "",
        shift_load_amps_shredder_four: "",
        shift_load_amps_shredder_five: "",
        shift_load_amps_efbpress_one: "",
        shift_load_amps_efbpress_two: "",
        shift_load_amps_efbpress_three: "",
        shift_load_amps_efbpress_four: "",
        shift_load_amps_efbpress_five: "",

        //A-shift
        // shift_reading_shredder_one: "",
        // shift_reading_shredder_two: "",
        // shift_reading_shredder_three: "",
        // shift_reading_shredder_four: "",
        // shift_reading_shredder_five: "",
        // shift_reading_efbpress_one: "",
        // shift_reading_efbpress_two: "",
        // shift_reading_efbpress_three: "",
        // shift_reading_efbpress_four: "",
        // shift_reading_efbpress_five: "",

        // shift_running_hrs_shredder_one: "",
        // shift_running_hrs_shredder_two: "",
        // shift_running_hrs_shredder_three: "",
        // shift_running_hrs_shredder_four: "",
        // shift_running_hrs_shredder_five: "",
        // shift_running_hrs_efbpress_one: "",
        // shift_running_hrs_efbpress_two: "",
        // shift_running_hrs_efbpress_three: "",
        // shift_running_hrs_efbpress_four: "",
        // shift_running_hrs_efbpress_five: "",

        // shift_load_amps_shredder_one: "",
        // shift_load_amps_shredder_two: "",
        // shift_load_amps_shredder_three: "",
        // shift_load_amps_shredder_four: "",
        // shift_load_amps_shredder_five: "",
        // shift_load_amps_efbpress_one: "",
        // shift_load_amps_efbpress_two: "",
        // shift_load_amps_efbpress_three: "",
        // shift_load_amps_efbpress_four: "",
        // shift_load_amps_efbpress_five: "",

        //B-shift
        // b_shift_reading_shredder_one: "",
        // b_shift_reading_shredder_two: "",
        // b_shift_reading_shredder_three: "",
        // b_shift_reading_shredder_four: "",
        // b_shift_reading_shredder_five: "",
        // b_shift_reading_efbpress_one: "",
        // b_shift_reading_efbpress_two: "",
        // b_shift_reading_efbpress_three: "",
        // b_shift_reading_efbpress_four: "",
        // b_shift_reading_efbpress_five: "",

        // b_shift_running_hrs_shredder_one: "",
        // b_shift_running_hrs_shredder_two: "",
        // b_shift_running_hrs_shredder_three: "",
        // b_shift_running_hrs_shredder_four: "",
        // b_shift_running_hrs_shredder_five: "",
        // b_shift_running_hrs_efbpress_one: "",
        // b_shift_running_hrs_efbpress_two: "",
        // b_shift_running_hrs_efbpress_three: "",
        // b_shift_running_hrs_efbpress_four: "",
        // b_shift_running_hrs_efbpress_five: "",

        // b_shift_load_amps_shredder_one: "",
        // b_shift_load_amps_shredder_two: "",
        // b_shift_load_amps_shredder_three: "",
        // b_shift_load_amps_shredder_four: "",
        // b_shift_load_amps_shredder_five: "",
        // b_shift_load_amps_efbpress_one: "",
        // b_shift_load_amps_efbpress_two: "",
        // b_shift_load_amps_efbpress_three: "",
        // b_shift_load_amps_efbpress_four: "",
        // b_shift_load_amps_efbpress_five: "",

        // //C-shift
        // c_shift_reading_shredder_one: "",
        // c_shift_reading_shredder_two: "",
        // c_shift_reading_shredder_three: "",
        // c_shift_reading_shredder_four: "",
        // c_shift_reading_shredder_five: "",
        // c_shift_reading_efbpress_one: "",
        // c_shift_reading_efbpress_two: "",
        // c_shift_reading_efbpress_three: "",
        // c_shift_reading_efbpress_four: "",
        // c_shift_reading_efbpress_five: "",

        // c_shift_running_hrs_shredder_one: "",
        // c_shift_running_hrs_shredder_two: "",
        // c_shift_running_hrs_shredder_three: "",
        // c_shift_running_hrs_shredder_four: "",
        // c_shift_running_hrs_shredder_five: "",
        // c_shift_running_hrs_efbpress_one: "",
        // c_shift_running_hrs_efbpress_two: "",
        // c_shift_running_hrs_efbpress_three: "",
        // c_shift_running_hrs_efbpress_four: "",
        // c_shift_running_hrs_efbpress_five: "",

        // c_shift_load_amps_shredder_one: "",
        // c_shift_load_amps_shredder_two: "",
        // c_shift_load_amps_shredder_three: "",
        // c_shift_load_amps_shredder_four: "",
        // c_shift_load_amps_shredder_five: "",
        // c_shift_load_amps_efbpress_one: "",
        // c_shift_load_amps_efbpress_two: "",
        // c_shift_load_amps_efbpress_three: "",
        // c_shift_load_amps_efbpress_four: "",
        // c_shift_load_amps_efbpress_five: "",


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
    this.startTime();
  },

  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncEfbSectionFormData"]),
    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`; // Format time as HH:MM:SS
    },

    startTime() {
      this.efbSectionForm.date_time = this.getCurrentTime();
      setInterval(() => {
        this.efbSectionForm.date_time = this.getCurrentTime();
      }, 1000);
    },
    async syncEfbSectionData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncEfbSectionFormData();
    },

    async EFBsectionFormOnSubmit() {
      const validate = await this.$refs.EFBForm.validate();

      const userData= JSON.parse(localStorage.getItem('userDetails'))

      const TotalEFBSectionFormData = {...this.efbSectionForm,...userData};
      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmdev/web-services/MillOperations/efbSectionLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(TotalEFBSectionFormData),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ EFB Section Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.EFBsectionFormOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ EFB Section Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.EFBsectionFormOnReset();
              }
            } else {
              this.EfbDataSaveToIndexedDB(TotalEFBSectionFormData);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            this.EFBsectionFormOnReset();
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

    EFBsectionFormOnReset() {
      this.efbSectionForm = {
        shift: "",
        date_time: "",
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        shift_reading_shredder_one: "",
        shift_reading_shredder_two: "",
        shift_reading_shredder_three: "",
        shift_reading_shredder_four: "",
        shift_reading_shredder_five: "",
        shift_reading_efbpress_one: "",
        shift_reading_efbpress_two: "",
        shift_reading_efbpress_three: "",
        shift_reading_efbpress_four: "",
        shift_reading_efbpress_five: "",

        shift_running_hrs_shredder_one: "",
        shift_running_hrs_shredder_two: "",
        shift_running_hrs_shredder_three: "",
        shift_running_hrs_shredder_four: "",
        shift_running_hrs_shredder_five: "",
        shift_running_hrs_efbpress_one: "",
        shift_running_hrs_efbpress_two: "",
        shift_running_hrs_efbpress_three: "",
        shift_running_hrs_efbpress_four: "",
        shift_running_hrs_efbpress_five: "",

        shift_load_amps_shredder_one: "",
        shift_load_amps_shredder_two: "",
        shift_load_amps_shredder_three: "",
        shift_load_amps_shredder_four: "",
        shift_load_amps_shredder_five: "",
        shift_load_amps_efbpress_one: "",
        shift_load_amps_efbpress_two: "",
        shift_load_amps_efbpress_three: "",
        shift_load_amps_efbpress_four: "",
        shift_load_amps_efbpress_five: "",

        // A-shift

        // shift_reading_shredder_one: "",
        // shift_reading_shredder_two: "",
        // shift_reading_shredder_three: "",
        // shift_reading_shredder_four: "",
        // shift_reading_shredder_five: "",
        // shift_reading_efbpress_one: "",
        // shift_reading_efbpress_two: "",
        // shift_reading_efbpress_three: "",
        // shift_reading_efbpress_four: "",
        // shift_reading_efbpress_five: "",

        // shift_running_hrs_shredder_one: "",
        // shift_running_hrs_shredder_two: "",
        // shift_running_hrs_shredder_three: "",
        // shift_running_hrs_shredder_four: "",
        // shift_running_hrs_shredder_five: "",
        // shift_running_hrs_efbpress_one: "",
        // shift_running_hrs_efbpress_two: "",
        // shift_running_hrs_efbpress_three: "",
        // shift_running_hrs_efbpress_four: "",
        // shift_running_hrs_efbpress_five: "",

        // shift_load_amps_shredder_one: "",
        // shift_load_amps_shredder_two: "",
        // shift_load_amps_shredder_three: "",
        // shift_load_amps_shredder_four: "",
        // shift_load_amps_shredder_five: "",
        // shift_load_amps_efbpress_one: "",
        // shift_load_amps_efbpress_two: "",
        // shift_load_amps_efbpress_three: "",
        // shift_load_amps_efbpress_four: "",
        // shift_load_amps_efbpress_five: "",

        //B-shift
        // b_shift_reading_shredder_one: "",
        // b_shift_reading_shredder_two: "",
        // b_shift_reading_shredder_three: "",
        // b_shift_reading_shredder_four: "",
        // b_shift_reading_shredder_five: "",
        // b_shift_reading_efbpress_one: "",
        // b_shift_reading_efbpress_two: "",
        // b_shift_reading_efbpress_three: "",
        // b_shift_reading_efbpress_four: "",
        // b_shift_reading_efbpress_five: "",

        // b_shift_running_hrs_shredder_one: "",
        // b_shift_running_hrs_shredder_two: "",
        // b_shift_running_hrs_shredder_three: "",
        // b_shift_running_hrs_shredder_four: "",
        // b_shift_running_hrs_shredder_five: "",
        // b_shift_running_hrs_efbpress_one: "",
        // b_shift_running_hrs_efbpress_two: "",
        // b_shift_running_hrs_efbpress_three: "",
        // b_shift_running_hrs_efbpress_four: "",
        // b_shift_running_hrs_efbpress_five: "",

        // b_shift_load_amps_shredder_one: "",
        // b_shift_load_amps_shredder_two: "",
        // b_shift_load_amps_shredder_three: "",
        // b_shift_load_amps_shredder_four: "",
        // b_shift_load_amps_shredder_five: "",
        // b_shift_load_amps_efbpress_one: "",
        // b_shift_load_amps_efbpress_two: "",
        // b_shift_load_amps_efbpress_three: "",
        // b_shift_load_amps_efbpress_four: "",
        // b_shift_load_amps_efbpress_five: "",

        // //C-shift
        // c_shift_reading_shredder_one: "",
        // c_shift_reading_shredder_two: "",
        // c_shift_reading_shredder_three: "",
        // c_shift_reading_shredder_four: "",
        // c_shift_reading_shredder_five: "",
        // c_shift_reading_efbpress_one: "",
        // c_shift_reading_efbpress_two: "",
        // c_shift_reading_efbpress_three: "",
        // c_shift_reading_efbpress_four: "",
        // c_shift_reading_efbpress_five: "",

        // c_shift_running_hrs_shredder_one: "",
        // c_shift_running_hrs_shredder_two: "",
        // c_shift_running_hrs_shredder_three: "",
        // c_shift_running_hrs_shredder_four: "",
        // c_shift_running_hrs_shredder_five: "",
        // c_shift_running_hrs_efbpress_one: "",
        // c_shift_running_hrs_efbpress_two: "",
        // c_shift_running_hrs_efbpress_three: "",
        // c_shift_running_hrs_efbpress_four: "",
        // c_shift_running_hrs_efbpress_five: "",

        // c_shift_load_amps_shredder_one: "",
        // c_shift_load_amps_shredder_two: "",
        // c_shift_load_amps_shredder_three: "",
        // c_shift_load_amps_shredder_four: "",
        // c_shift_load_amps_shredder_five: "",
        // c_shift_load_amps_efbpress_one: "",
        // c_shift_load_amps_efbpress_two: "",
        // c_shift_load_amps_efbpress_three: "",
        // c_shift_load_amps_efbpress_four: "",
        // c_shift_load_amps_efbpress_five: "",
      };

      this.$nextTick(()=>{
        this.$refs.EFBForm.resetValidation();
      })
    },
    EfbDataSaveToIndexedDB(data) {
      const EfbTransaction = this.db.transaction(
        ["efbSectionFormData"],
        "readwrite"
      );
      const objectStore = EfbTransaction.objectStore("efbSectionFormData");
      objectStore.add(data);

      EfbTransaction.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      EfbTransaction.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.EFBsectionFormOnReset();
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
